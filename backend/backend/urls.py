from django.contrib import admin
from django.urls import include, path, re_path
from django.views.generic import TemplateView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('predictor.urls')),
    path('api/', include('predictor.urls')),
    re_path(r'^(?!api/|admin/).*$',
            TemplateView.as_view(template_name='index.html')),
]
