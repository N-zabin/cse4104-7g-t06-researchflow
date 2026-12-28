
from django.db import models
from django.contrib.auth.models import User


class Workspace(models.Model):
    workspace_id = models.BigAutoField(primary_key=True)
    owner = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="owned_workspaces"
    )
    name = models.CharField(max_length=150)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)


class WorkspaceMember(models.Model):
    membership_id = models.BigAutoField(primary_key=True)
    workspace = models.ForeignKey(Workspace, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    role = models.CharField(max_length=30)
    joined_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["workspace", "user"],
                name="unique_workspace_member"
            )
        ]


class Paper(models.Model):
    paper_id = models.BigAutoField(primary_key=True)
    workspace = models.ForeignKey(Workspace, on_delete=models.CASCADE)
    added_by = models.ForeignKey(User, on_delete=models.CASCADE)
    title = models.TextField()
    authors = models.TextField()
    publication_year = models.IntegerField()
    abstract = models.TextField(blank=True)
    DOI = models.CharField(max_length=255, blank=True)
    source_name = models.CharField(max_length=150, blank=True)
    source_url = models.TextField(blank=True)


class PaperFile(models.Model):
    file_id = models.BigAutoField(primary_key=True)
    paper = models.ForeignKey(Paper, on_delete=models.CASCADE)
    uploaded_by = models.ForeignKey(User, on_delete=models.CASCADE)
    storage_path = models.TextField()
    original_filename = models.CharField(max_length=255)
    mime_type = models.CharField(max_length=100)
    file_size = models.BigIntegerField()
    processing_status = models.CharField(max_length=30)


class Analysis(models.Model):
    analysis_id = models.BigAutoField(primary_key=True)
    paper = models.ForeignKey(Paper, on_delete=models.CASCADE)
    requested_by = models.ForeignKey(User, on_delete=models.CASCADE)
    analysis_type = models.CharField(max_length=100)
    generated_content = models.TextField(blank=True)
    model_name = models.CharField(max_length=100)
    status = models.CharField(max_length=30)
    created_at = models.DateTimeField(auto_now_add=True)


class Matrix(models.Model):
    matrix_id = models.BigAutoField(primary_key=True)
    workspace = models.ForeignKey(Workspace, on_delete=models.CASCADE)
    created_by = models.ForeignKey(User, on_delete=models.CASCADE)
    title = models.CharField(max_length=200)
    created_at = models.DateTimeField(auto_now_add=True)


class MatrixEntry(models.Model):
    entry_id = models.BigAutoField(primary_key=True)
    matrix = models.ForeignKey(Matrix, on_delete=models.CASCADE)
    paper = models.ForeignKey(Paper, on_delete=models.CASCADE)
    method_summary = models.TextField(blank=True)
    dataset_summary = models.TextField(blank=True)
    findings = models.TextField(blank=True)
    limitations = models.TextField(blank=True)
    source_reference = models.TextField(blank=True)


class Comment(models.Model):
    comment_id = models.BigAutoField(primary_key=True)
    workspace = models.ForeignKey(Workspace, on_delete=models.CASCADE)
    paper = models.ForeignKey(
        Paper,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    body = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
