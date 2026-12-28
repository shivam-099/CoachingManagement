from django.db import models

# Create your models here.
class Enquire(models.Model):
    name = models.CharField(max_length=200)
    number = models.IntegerField(max_length=10)
    target_class = models.CharField(max_length=50)
    message = models.TextField()

    def __str__(self):
        return self.name
