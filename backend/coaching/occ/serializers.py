from .models import *
from rest_framework import serializers

class EquireSerializer(serializers.ModelSerializer):
    class Meta:
        models = Enquire
        fields = "__all__"