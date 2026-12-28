from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    EmailTokenObtainPairView,
    RegisterView,
    ProfileView,
    LogoutView,
    PaperListCreateView,
    PaperUploadView,
    PaperAnalysisView,
)

urlpatterns = [
    path("login/", EmailTokenObtainPairView.as_view(), name="token-obtain-pair"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
    path("register/", RegisterView.as_view(), name="register"),
    path("profile/", ProfileView.as_view(), name="profile"),
    path("logout/", LogoutView.as_view(), name="logout"),
    path("papers/", PaperListCreateView.as_view(), name="paper-list-create"),
    path("papers/upload/", PaperUploadView.as_view(), name="paper-upload"),
    path("papers/analyze/", PaperAnalysisView.as_view(), name="paper-analysis"),
]
