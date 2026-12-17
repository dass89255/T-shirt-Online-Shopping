
from django.shortcuts import render
from django.contrib.auth import authenticate, get_user_model


# from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser


from django.contrib.auth.models import User
from rest_framework.decorators import api_view, permission_classes

from .serializers import RegisterSerializer


User = get_user_model()


# USER REGISTRATION
@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):

    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():

        user = serializer.save()

        return Response({
            "message": "Registration successful!",
            "username": user.username
        }, status=status.HTTP_201_CREATED)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


# USER LOGIN USING EMAIL
@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):

    email = request.data.get('email')
    password = request.data.get('password')

    user = User.objects.filter(email=email).first()

    if user is None:
        return Response(
            {"error": "Invalid email or password"},
            status=400
        )

    authenticated_user = authenticate(
        request,
        username=user.username,
        password=password
    )

    if authenticated_user is None:
        return Response(
            {"error": "Invalid email or password"},
            status=400
        )

    token, created = Token.objects.get_or_create(
        user=authenticated_user
    )

    return Response({
    "message": "Login successful",
    "token": token.key,
    "user": {
        "id": authenticated_user.id,
        "email": authenticated_user.email,
        "username": authenticated_user.username,
        "is_staff": authenticated_user.is_staff,
        "is_superuser": authenticated_user.is_superuser
    }
})

# USER LOGOUT
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout(request):

    request.user.auth_token.delete()

    return Response({
        "message": "Logout successful!"
    })


# ADMIN: VIEW ALL REGISTERED CUSTOMERS

@api_view(['GET'])
@permission_classes([IsAdminUser])
def admin_customers(request):

    customers = User.objects.filter(
        is_staff=False,
        is_superuser=False
    ).order_by('-date_joined')

    customer_list = []

    for user in customers:

        customer_list.append({
            "id": user.id,
            "username": user.username,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "email": user.email,
            "date_joined": user.date_joined,
            "is_active": user.is_active
        })

    return Response(customer_list)

@api_view(['DELETE'])
@permission_classes([IsAdminUser])
def delete_customer(request, user_id):

    try:
        customer = User.objects.get(
            id=user_id,
            is_staff=False,
            is_superuser=False
        )

        customer.delete()

        return Response(
            {"message": "Customer deleted successfully"},
            status=status.HTTP_200_OK
        )

    except User.DoesNotExist:
        return Response(
            {"error": "Customer not found"},
            status=status.HTTP_404_NOT_FOUND
        )