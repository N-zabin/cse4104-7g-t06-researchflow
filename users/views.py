from django.db.models import Q
from rest_framework import generics, status
from rest_framework.generics import CreateAPIView, RetrieveUpdateAPIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView

from .models import Paper, PaperFile, Analysis
from .serializers import (
    EmailTokenObtainPairSerializer,
    RegisterSerializer,
    UserProfileSerializer,
    PaperSerializer,
    PaperFileSerializer,
    AnalysisSerializer,
)

from ai_engine.pdf_extractor import extract_text_from_pdf
from ai_engine.research_workflow import run_research_analysis


class EmailTokenObtainPairView(TokenObtainPairView):
    serializer_class = EmailTokenObtainPairSerializer


class RegisterView(CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


class ProfileView(RetrieveUpdateAPIView):
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        refresh_token = request.data.get("refresh")

        if not refresh_token:
            return Response(
                {"error": "Refresh token is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            token = RefreshToken(refresh_token)
            token.blacklist()

            return Response(
                {"message": "Successfully logged out."},
                status=status.HTTP_200_OK,
            )

        except Exception:
            return Response(
                {"error": "Invalid or expired refresh token."},
                status=status.HTTP_400_BAD_REQUEST,
            )


class PaperListCreateView(generics.ListCreateAPIView):
    serializer_class = PaperSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Paper.objects.filter(added_by=self.request.user)
        query = self.request.query_params.get("q", "").strip()
        if query:
            queryset = queryset.filter(
                Q(title__icontains=query) | Q(abstract__icontains=query)
            )
        return queryset

    def perform_create(self, serializer):
        serializer.save(added_by=self.request.user)


class PaperUploadView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        serializer = PaperFileSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(uploaded_by=request.user)

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )


class PaperAnalysisView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        paper_id = request.data.get("paper_id")

        if not paper_id:
            return Response(
                {"error": "paper_id is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if not Paper.objects.filter(
            paper_id=paper_id,
            added_by=request.user,
        ).exists():
            return Response(
                {"error": "Paper not found or access denied."},
                status=status.HTTP_404_NOT_FOUND,
            )

        try:
            paper_file = PaperFile.objects.get(
                paper_id=paper_id,
                uploaded_by=request.user,
            )

            extracted_text = extract_text_from_pdf(
                paper_file.storage_path
            )

            analysis_result = run_research_analysis(extracted_text)

            analysis = Analysis.objects.create(
                paper_id=paper_id,
                requested_by=request.user,
                analysis_type="Full Paper Analysis",
                generated_content=analysis_result,
                model_name="Gemini",
                status="completed",
            )

            paper_file.processing_status = "completed"
            paper_file.save(update_fields=["processing_status"])

            return Response(
                AnalysisSerializer(analysis).data,
                status=status.HTTP_200_OK,
            )

        except PaperFile.DoesNotExist:
            return Response(
                {"error": "Uploaded PDF not found for this paper."},
                status=status.HTTP_404_NOT_FOUND,
            )

        except (FileNotFoundError, ValueError, RuntimeError) as error:
            return Response(
                {"error": str(error)},
                status=status.HTTP_400_BAD_REQUEST,
            )

        except Exception as error:
            return Response(
                {"error": f"Analysis failed: {str(error)}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )
