
from django.urls import path
from .views import (
    RegisterView,
    ProfileView,
    LogoutView,
    PaperListCreateView,
    PaperUploadView,
    PaperAnalysisView,
)

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("logout/", LogoutView.as_view(), name="logout"),
    path("papers/", PaperListCreateView.as_view(), name="paper-list-create"),
    path("papers/upload/", PaperUploadView.as_view(), name="paper-upload"),
    path("papers/analyze/", PaperAnalysisView.as_view(), name="paper-analysis"),
]
