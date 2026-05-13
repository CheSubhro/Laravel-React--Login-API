<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function register(Request $request)
    {
        $request->validate([

            'name'=>'required',
            'email'=>'required|email',
            'password'=>'required|confirmed'
        ]);

        if(User::where('email', $request->email)->first()){
            return response([
                'error'=>'Email Allready Exist'
            ],404);
        }

        $user = User::create([
            'name'=>$request->name,
            'email'=>$request->email,
            'password'=>Hash::make($request->password)
        ]);
        // $token = $user->createToken($request->email)->plainTextToken;
        return response([
            // 'token'=>$token,
            'success'=>'success'
        ],200);
    }


    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function login(Request $request)
    {
        $request->validate([
            'email'=>'required|email',
            'password'=>'required'
        ]);

        $user = User::where('email', $request->email)->first();

        if($user && Hash::check($request->password, $user->password)){

            $token = $user->createToken($request->email)->plainTextToken;
            return response([
                'token'=>$token,
                'success'=>'success'
            ],200);
        }

        return response([
            'success'=>'Provided Credential are incorrect'
        ],401);

    }

    
    public function logout()
    {
        auth()->user()->tokens()->delete();
        return response([
            'success'=>'success'
        ],200);
    }

    
    public function loggeduser()
    {
        $loggeduser = auth()->user(); 
        return response([
            'user'=>$loggeduser,
            'success'=>'success'
        ],200);
    }

    public function changepassword(Request $request)
    {
        $request->validate([
            'password'=>'required|confirmed'
        ]);

        $loggeduser = auth()->user(); 

        $loggeduser->password=Hash::make($request->password);

        $loggeduser->save();

        return response([
            'success'=>'success'
        ],200);

    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        //
    }
}
