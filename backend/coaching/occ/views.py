from django.shortcuts import render
from rest_framework import viewsets
from .serializers import EquireSerializer
from .models import Enquire

# Create your views here.
class EnqireViewSet(viewsets.ModelViewSet):
    serializer_class = EquireSerializer
    queryset = Enquire.objects.all()