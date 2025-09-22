from django.shortcuts import render
from .serializers import UserSerilizer
from rest_framework import generics
from rest_framework.permissions import AllowAny
from django.contrib.auth.models import User

# Create your views here.
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerilizer
    permission_classes = [AllowAny]
