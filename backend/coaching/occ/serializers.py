from .models import Enquire
from rest_framework import serializers

class EquireSerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquire
        fields = "__all__"