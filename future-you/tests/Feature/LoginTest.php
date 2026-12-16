<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;
class LoginTest extends TestCase
{
    use RefreshDatabase;
    /**
     * A basic feature test example.
     */
    public function test_example(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
    }
    public function test_login_example()
    {
      $user = User::factory()->create([
            'email' => 'john@example.com',
            'password' => 'John123!'
        ]);
        $response = $this->postJson('api/user/login',[
            'email' => 'john@example.com',
            'password' => 'John123!',
        ]);
       
       $response->assertJsonStructure([
    'data' => [
        'token',
        'user',
        'username'
    ]
]);
        $response->assertStatus(200); 
    }
   public function test_login_with_incorrect_password()
{
    User::factory()->create([
        'email' => 'john@example.com',
        'password' => 'chestdaymannetje'
    ]);
    $response = $this->postJson('api/user/login',[
            'email' => 'john@example.com',
            'password' => 'demanvanvandaag',
        ]);
        $response->assertJsonMissingPath('data.token');
        $response->assertStatus(401);

}
public function test_login_with_unathenticated_user()
{
    User::factory()->create([
        'email' => 'john@example.com',
        'password' => 'chestdaymannetje'
    ]);
    $response = $this->postJson('api/user/login',[
            'email' => 'rick@example.com',
            'password' => 'demanvanvandaag',
        ]);
        $response->assertJsonMissingPath('data.token');
        $response->assertStatus(401);

}
}
