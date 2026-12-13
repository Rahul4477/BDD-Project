Feature:Login feature

    As a registered user, I want to Login in the application.

    Scenario: Login with valid Credentials

    Given user is on the home page
    And user click on login link
    When user enters username as "<uName>"
    And user enters password as "<passwd>"
    Then click on login button

    Examples:
        | uName | passwd |
        | bipin1234  | Password_1234 |
        | bipin4321  | Password_1234 |