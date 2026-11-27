from django.contrib import admin
from django.conf import settings
from django.urls import path, include
from django.contrib.staticfiles.urls import staticfiles_urlpatterns


urlpatterns = [
    path('admin/', admin.site.urls),
    path('learn/', include('api.learn_urls')),
    path('api/', include('api.urls')),
    path('', include('knowescape.urls')),
]

if settings.DEBUG:
    urlpatterns += staticfiles_urlpatterns()
