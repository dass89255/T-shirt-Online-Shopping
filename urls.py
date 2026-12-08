from django.urls import path
from . import views

urlpatterns = [

    path('register/', views.register, name='register'),

    path('login/', views.login_view, name='login'),

    path('logout/', views.logout, name='logout'),
    path('admin-customers/<int:user_id>/delete/',views.delete_customer, name='delete-customer'),

    path(
        'admin-customers/',
        views.admin_customers,
        name='admin-customers'
    ),

]