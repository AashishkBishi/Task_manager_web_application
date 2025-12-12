from django.contrib import admin

# Register your models here.
from .models import *
admin.site.register(project)
admin.site.register( projectManager)
admin.site.register(Employees)
