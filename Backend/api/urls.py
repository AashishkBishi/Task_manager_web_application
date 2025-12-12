from django.urls import path
from.views import *
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register('project',projectViewset,basename='project')
router.register('projectmanager',projectManagerViewset,basename='projectmanager')
router.register('employees',EmployeesViewset,basename='employees')
urlpatterns = router.urls


# urlpatterns = [
#     path('',home)
# ]
