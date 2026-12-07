
from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Paper, PaperFile, Analysis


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
