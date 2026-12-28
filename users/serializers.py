from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import Paper, PaperFile, Analysis


class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = "email"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields.pop(self.username_field, None)
        self.fields["email"] = serializers.EmailField(required=False)
        self.fields["username"] = serializers.CharField(required=False)

    def validate(self, attrs):
        email = (attrs.get("email") or "").strip()
        username = (attrs.get("username") or "").strip()
        password = attrs.get("password")

        user_obj = None
        if email:
            user_obj = User.objects.filter(email__iexact=email).first()
        elif username:
            if "@" in username:
                user_obj = User.objects.filter(email__iexact=username).first()
            else:
                user_obj = User.objects.filter(username__iexact=username).first()

        if not user_obj:
            raise serializers.ValidationError(
                {"detail": "No active account found with the given credentials"}
            )

        user = authenticate(
            request=self.context.get("request"),
            username=user_obj.username,
            password=password,
        )
        if not user:
            raise serializers.ValidationError(
                {"detail": "No active account found with the given credentials"}
            )

        refresh = self.get_token(user)
        return {
            "refresh": str(refresh),
            "access": str(refresh.access_token),
        }


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["id", "username", "email", "password"]

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email"]


class PaperSerializer(serializers.ModelSerializer):
    class Meta:
        model = Paper
        fields = "__all__"
        read_only_fields = ["added_by"]


class PaperFileSerializer(serializers.ModelSerializer):
    class Meta:
        model = PaperFile
        fields = "__all__"
        read_only_fields = ["uploaded_by"]


class AnalysisSerializer(serializers.ModelSerializer):
    class Meta:
        model = Analysis
        fields = "__all__"
        read_only_fields = ["requested_by"]
