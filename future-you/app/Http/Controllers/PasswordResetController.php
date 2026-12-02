<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;
use Mockery\Generator\StringManipulation\Pass\Pass;
use Illuminate\Support\Facades\Hash;
class PasswordResetController extends Controller
{
    public function forgotPassword(Request $request){
        $request->validate([
            'email' => 'required|email',
        ]);
    (Password::sendResetLink($request->only('email')));
    return response()->json([
                'message' => 'If an account exists, a password reset link will be sent.'
    ],200);
    }
    public function resetPassword(Request $request) {
        
        $request->validate([
            'email' => 'required|email',
            'token' => 'required|string',
            'password' => 'required|string|min:8|confirmed',
        ]);
        $status = Password::reset($request->only(
            'email',
            'token',
            'password',
            'password_confirmation',
        ),
        function ($user, $password) {
            $hashPassword = Hash::make($password);
            $user->password = $hashPassword;
            $user->save();
            $user->tokens()->delete();
});
 if ($status === Password::PASSWORD_RESET){
    return response()->json([
        'success' => true,
        'message' => 'Password successfully reset'
        
    ],200);
}
return response()->json([
    'success' => false,
    'message' => 'Invalid or expired password reset token.'
], 422);
    }
    
}