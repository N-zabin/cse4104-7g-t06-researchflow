from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from users.views import ProfileView

urlpatterns = [
    path('admin/', admin.site.urls),

    # Registration API
    path('api/auth/', include('users.urls')),

    # JWT Login and Refresh API
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # User Profile API
    path('api/users/me/', ProfileView.as_view(), name='profile'),
]