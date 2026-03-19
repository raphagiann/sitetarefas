#!/usr/bin/env python3
import requests
import sys
import json
from datetime import datetime, timedelta
import time

class ZenTaskAPITester:
    def __init__(self, base_url="https://todo-system-prod.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_base = f"{base_url}/api"
        self.token = None
        self.user_data = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_result(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
        
        result = {
            "test": name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} | {name}")
        if details:
            print(f"     Details: {details}")
        print()

    def make_request(self, method, endpoint, data=None, expected_status=200):
        """Make HTTP request with proper headers"""
        url = f"{self.api_base}{endpoint}"
        headers = {'Content-Type': 'application/json'}
        
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'

        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)
            else:
                raise ValueError(f"Unsupported method: {method}")

            success = response.status_code == expected_status
            response_data = {}
            
            try:
                response_data = response.json() if response.text else {}
            except json.JSONDecodeError:
                response_data = {"raw_response": response.text}

            return success, response_data, response.status_code

        except Exception as e:
            return False, {"error": str(e)}, 0

    def test_user_registration(self):
        """Test user registration endpoint"""
        timestamp = int(datetime.now().timestamp())
        test_data = {
            "name": f"Test User {timestamp}",
            "email": f"testuser{timestamp}@example.com",
            "password": "TestPassword123!"
        }
        
        success, response, status = self.make_request('POST', '/auth/register', test_data, 200)
        
        if success and 'access_token' in response and 'user' in response:
            self.token = response['access_token']
            self.user_data = response['user']
            self.test_email = test_data['email']
            self.test_password = test_data['password']
            self.log_result("User Registration", True, f"User ID: {self.user_data['id']}")
            return True
        else:
            self.log_result("User Registration", False, f"Status: {status}, Response: {response}")
            return False

    def test_user_login(self):
        """Test user login endpoint"""
        if not hasattr(self, 'test_email'):
            self.log_result("User Login", False, "No test user to login with")
            return False
            
        login_data = {
            "email": self.test_email,
            "password": self.test_password
        }
        
        success, response, status = self.make_request('POST', '/auth/login', login_data, 200)
        
        if success and 'access_token' in response:
            # Update token from login
            self.token = response['access_token']
            self.log_result("User Login", True, f"Token received")
            return True
        else:
            self.log_result("User Login", False, f"Status: {status}, Response: {response}")
            return False

    def test_get_current_user(self):
        """Test get current user endpoint"""
        if not self.token:
            self.log_result("Get Current User", False, "No auth token")
            return False
            
        success, response, status = self.make_request('GET', '/auth/me', None, 200)
        
        if success and 'id' in response and 'email' in response:
            self.log_result("Get Current User", True, f"User: {response['name']}")
            return True
        else:
            self.log_result("Get Current User", False, f"Status: {status}, Response: {response}")
            return False

    def test_create_task(self):
        """Test task creation endpoint"""
        if not self.token:
            self.log_result("Create Task", False, "No auth token")
            return False
            
        task_data = {
            "title": f"Test Task {datetime.now().strftime('%H:%M:%S')}",
            "description": "This is a test task description",
            "status": "todo",
            "priority": "high",
            "due_date": (datetime.now() + timedelta(days=7)).strftime('%Y-%m-%d')
        }
        
        success, response, status = self.make_request('POST', '/tasks', task_data, 200)
        
        if success and 'id' in response:
            self.test_task_id = response['id']
            self.log_result("Create Task", True, f"Task ID: {self.test_task_id}")
            return True
        else:
            self.log_result("Create Task", False, f"Status: {status}, Response: {response}")
            return False

    def test_get_tasks(self):
        """Test get tasks endpoint"""
        if not self.token:
            self.log_result("Get Tasks", False, "No auth token")
            return False
            
        success, response, status = self.make_request('GET', '/tasks', None, 200)
        
        if success and isinstance(response, list):
            self.log_result("Get Tasks", True, f"Found {len(response)} tasks")
            return True
        else:
            self.log_result("Get Tasks", False, f"Status: {status}, Response: {response}")
            return False

    def test_get_tasks_with_status_filter(self):
        """Test get tasks with status filter"""
        if not self.token:
            self.log_result("Get Tasks (Status Filter)", False, "No auth token")
            return False
            
        success, response, status = self.make_request('GET', '/tasks?status=todo', None, 200)
        
        if success and isinstance(response, list):
            self.log_result("Get Tasks (Status Filter)", True, f"Found {len(response)} todo tasks")
            return True
        else:
            self.log_result("Get Tasks (Status Filter)", False, f"Status: {status}, Response: {response}")
            return False

    def test_get_tasks_with_priority_filter(self):
        """Test get tasks with priority filter"""
        if not self.token:
            self.log_result("Get Tasks (Priority Filter)", False, "No auth token")
            return False
            
        success, response, status = self.make_request('GET', '/tasks?priority=high', None, 200)
        
        if success and isinstance(response, list):
            self.log_result("Get Tasks (Priority Filter)", True, f"Found {len(response)} high priority tasks")
            return True
        else:
            self.log_result("Get Tasks (Priority Filter)", False, f"Status: {status}, Response: {response}")
            return False

    def test_get_single_task(self):
        """Test get single task endpoint"""
        if not self.token or not hasattr(self, 'test_task_id'):
            self.log_result("Get Single Task", False, "No auth token or task ID")
            return False
            
        success, response, status = self.make_request('GET', f'/tasks/{self.test_task_id}', None, 200)
        
        if success and 'id' in response:
            self.log_result("Get Single Task", True, f"Task: {response['title']}")
            return True
        else:
            self.log_result("Get Single Task", False, f"Status: {status}, Response: {response}")
            return False

    def test_update_task(self):
        """Test update task endpoint"""
        if not self.token or not hasattr(self, 'test_task_id'):
            self.log_result("Update Task", False, "No auth token or task ID")
            return False
            
        update_data = {
            "title": "Updated Test Task",
            "status": "in_progress",
            "priority": "medium"
        }
        
        success, response, status = self.make_request('PUT', f'/tasks/{self.test_task_id}', update_data, 200)
        
        if success and response.get('title') == update_data['title']:
            self.log_result("Update Task", True, f"Updated task: {response['title']}")
            return True
        else:
            self.log_result("Update Task", False, f"Status: {status}, Response: {response}")
            return False

    def test_delete_task(self):
        """Test delete task endpoint"""
        if not self.token or not hasattr(self, 'test_task_id'):
            self.log_result("Delete Task", False, "No auth token or task ID")
            return False
            
        success, response, status = self.make_request('DELETE', f'/tasks/{self.test_task_id}', None, 200)
        
        if success and 'message' in response:
            self.log_result("Delete Task", True, response['message'])
            return True
        else:
            self.log_result("Delete Task", False, f"Status: {status}, Response: {response}")
            return False

    def test_auth_protection(self):
        """Test that protected endpoints require authentication"""
        # Temporarily remove token
        original_token = self.token
        self.token = None
        
        success, response, status = self.make_request('GET', '/tasks', None, 401)
        
        # Restore token
        self.token = original_token
        
        if success:  # Success means we got expected 401
            self.log_result("Auth Protection", True, "Protected endpoint correctly requires auth")
            return True
        else:
            self.log_result("Auth Protection", False, f"Expected 401, got {status}")
            return False

    def run_all_tests(self):
        """Run all API tests"""
        print("=" * 60)
        print("ZenTask API Testing Suite")
        print("=" * 60)
        print(f"Testing against: {self.api_base}")
        print()

        # Test sequence - order matters for some tests
        test_sequence = [
            self.test_user_registration,
            self.test_user_login,
            self.test_get_current_user,
            self.test_create_task,
            self.test_get_tasks,
            self.test_get_tasks_with_status_filter,
            self.test_get_tasks_with_priority_filter,
            self.test_get_single_task,
            self.test_update_task,
            self.test_delete_task,
            self.test_auth_protection,
        ]

        for test_func in test_sequence:
            test_func()

        # Print summary
        print("=" * 60)
        print("TEST SUMMARY")
        print("=" * 60)
        print(f"Total tests: {self.tests_run}")
        print(f"Passed: {self.tests_passed}")
        print(f"Failed: {self.tests_run - self.tests_passed}")
        print(f"Success rate: {(self.tests_passed/self.tests_run)*100:.1f}%")
        
        return self.tests_passed == self.tests_run

def main():
    """Main function"""
    print("Starting ZenTask API tests...")
    
    tester = ZenTaskAPITester()
    success = tester.run_all_tests()
    
    # Save detailed results
    with open('/app/test_reports/backend_api_results.json', 'w') as f:
        json.dump({
            "timestamp": datetime.now().isoformat(),
            "total_tests": tester.tests_run,
            "passed_tests": tester.tests_passed,
            "success_rate": f"{(tester.tests_passed/tester.tests_run)*100:.1f}%",
            "results": tester.test_results
        }, f, indent=2)
    
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())