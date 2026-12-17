<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RepsValidationTest extends TestCase
{
    use RefreshDatabase; 

    public function test_minimal_1_rep(): void
    {
        $user = User::factory()->create([
            'email' => 'rick@gmail.com',
            'password' => 'ikbenhem123',
        ]);

        $response = $this->actingAs($user)->postJson('/api/workout-set', [
            'reps' => 0,
        ]);
        $response->assertStatus(404);
    }
}
