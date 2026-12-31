from django.db import models

# Create your models here.
class Enquire(models.Model):
    enquiry_name = models.CharField(max_length=200)
    number = models.IntegerField()
    target_class = models.CharField(max_length=50)
    message = models.TextField()
    date = models.DateField(auto_now_add=True ) 

    def __str__(self):
        return self.name
