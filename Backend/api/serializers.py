from rest_framework import serializers
from.models import *

class projectserializer(serializers.ModelSerializer):
    class Meta:
        model = project
        fields = ('id','name','projectmanager','start_date','employees','end_date','comments','status')

class ProjectManagerSerializer(serializers.ModelSerializer):
    class Meta:
        model = projectManager
        fields = ('name','id') 
class EmployeesSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employees
        fields = ('name','id')                  

    

