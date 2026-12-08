Feature: Swag Labs Mobile Application E2E Testing

  Scenario: Successful login with valid credentials on mobile app
    Given user is on the Swag Labs mobile login screen
    When user logs in on mobile with username "standard_user" and password "secret_sauce"
    Then user should see the mobile Products screen

  Scenario: Failed login with locked out user on mobile app
    Given user is on the Swag Labs mobile login screen
    When user logs in on mobile with username "locked_out_user" and password "secret_sauce"
    Then user should see mobile error message "Sorry, this user has been locked out."

  Scenario: Add product to cart and open Cart screen on mobile app
    Given user is logged in to the mobile Products screen
    When user adds the first product to cart and opens the Cart screen
    Then user should see "Sauce Labs Backpack" in the mobile Cart screen

  Scenario: Open navigation menu and logout from mobile app
    Given user is logged in to the mobile Products screen
    When user opens the mobile navigation menu and taps Logout
    Then user should be returned to the mobile login screen

  Scenario: Failed login with invalid password on mobile app
    Given user is on the Swag Labs mobile login screen
    When user logs in on mobile with username "standard_user" and password "wrong_password"
    Then user should see mobile error message "Username and password do not match"

  Scenario: Failed login with empty username on mobile app
    Given user is on the Swag Labs mobile login screen
    When user logs in on mobile with username "" and password "secret_sauce"
    Then user should see mobile error message "Username is required"
  
  Scenario: Full end-to-end mobile user journey from login to logout
    Given user is on the Swag Labs mobile login screen
    When user logs in on mobile with username "standard_user" and password "secret_sauce"
    Then user should see the mobile Products screen
    When user adds the first product to cart and opens the Cart screen
    Then user should see "Sauce Labs Backpack" in the mobile Cart screen
    When user opens the mobile navigation menu and taps Logout
    Then user should be returned to the mobile login screen