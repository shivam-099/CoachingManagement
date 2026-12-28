from django.shortcuts import render
from rest_framework import viewsets
from .serializers import EnEquireSerializer
from .models import Enquire

# Create your views here.
class EnqireViewSet(viewsets.ModelViewSet):
    serializer_class = EnEquireSerializer
    queryset = Enquire.objects.all()
