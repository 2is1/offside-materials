# TASKS.md — Offside Football Prediction Platform

## 0. Project Setup

### 0.1 Repository setup

- [ ] Create three separate GitHub repositories using `master` as the default branch:
  - `offside-backend`
  - `offside-frontend`
  - `offside-mobile`
- [ ] Add a README to each repository describing its purpose, local setup, environment variables, and deployment notes.
- [ ] Add `.gitignore`, editor configuration, and basic linting/formatting configuration to each repository.
- [ ] Configure CI checks for linting, type checking, tests, and build success in all three repositories.
- [ ] Create separate issue labels for `backend`, `frontend`, `mobile`, `database`, `auth`, `tournament`, `prediction`, `scoring`, `UI`, `notification`, and `release`.

### 0.2 Backend repository setup

- [ ] Initialize a NestJS project in `offside-backend` using `yarn`.
- [ ] Configure TypeScript, ESLint, Prettier, Jest, and Swagger/OpenAPI documentation.
- [ ] Configure PostgreSQL connection using environment variables.
- [ ] Add database migration tooling and create an initial migration strategy.
- [ ] Configure global validation, exception filters, request logging, CORS, and API prefix.
- [ ] Create the following backend folder structure:
  - `src/auth`
  - `src/users`
  - `src/tournaments`
  - `src/tournament-users`
  - `src/predictions`
  - `src/scoring`
  - `src/matches`
  - `src/results`
  - `src/rankings`
  - `src/updates`
  - `src/messages`
  - `src/logs`
  - `src/notifications`
  - `src/themes`
  - `src/credits`
  - `src/referrals`
  - `src/payments`
  - `src/exports`
  - `src/football-data`
  - `src/common`
- [ ] Store assets in `src/assets`, preferring SVG files over large raster images.
- [ ] Organize models, enums, interfaces, and services by domain inside the backend.
- [ ] Create one controller per screen or per domain (for example auth, tournaments, predictions).

### 0.3 Frontend repository setup

- [ ] Initialize a React web application in `offside-frontend` using `yarn`.
- [ ] Configure TypeScript, ESLint, Prettier, testing tools, routing, state management, and HTTP client.
- [ ] Configure a design system with consistent colors, typography, spacing, borders, shadows, buttons, inputs, cards, tables, modals, and toasts.
- [ ] Create the following frontend folder structure:
  - `src/assets`
  - `src/components`
  - `src/layouts`
  - `src/pages`
  - `src/services`
  - `src/hooks`
  - `src/context`
  - `src/models`
  - `src/enums`
  - `src/interfaces`
  - `src/utils`
- [ ] Create one primary component per screen and add reusable sub-components where needed.
- [ ] Organize models, enums, interfaces, and services by domain inside the frontend.
- [ ] Store icons, illustrations, and images in `src/assets`, prefer SVG assets.
- [ ] Implement a consistent Tricount-like visual style: clean cards, readable typography, generous spacing, and simple navigation.

### 0.4 Mobile repository setup

- [ ] Initialize a React Native application in `offside-mobile` using `yarn`.
- [ ] Configure TypeScript, ESLint, Prettier, testing tools, navigation, state management, HTTP client, secure storage, and push notification infrastructure.
- [ ] Configure Android and iOS build environments.
- [ ] Create the following mobile folder structure:
  - `src/assets`
  - `src/components`
  - `src/screens`
  - `src/navigation`
  - `src/services`
  - `src/hooks`
  - `src/context`
  - `src/models`
  - `src/enums`
  - `src/interfaces`
  - `src/utils`
- [ ] Create one primary screen component per app screen and add reusable sub-components where needed.
- [ ] Organize models, enums, interfaces, and services by domain inside the mobile app.
- [ ] Store icons, illustrations, and images in `src/assets`, prefer SVG assets.
- [ ] Apply the same Tricount-inspired visual direction as the web app while respecting native mobile interaction patterns.

## 1. Database and Core Data Model

### 1.1 Database conventions
- [ ] Use PostgreSQL as the primary database.
- [ ] Use a GUID `code` column as the unique identifier for every database table instead of numeric IDs.
- [ ] Add `created_at` and `updated_at` timestamps to all core tables.
- [ ] Use soft deletion only where explicitly required, tournament deletion must permanently remove related tournament data.
- [ ] Ensure all string columns support RTL languages, including Persian.
- [ ] Create indexes for frequently queried fields, especially tournament membership, predictions, logs, notifications, and message-read state.

### 1.2 Core entities
- [ ] Create `users` with:
  - `code`
  - `username`
  - `password_hash`
  - `email`
  - `alias`
  - `avatar`
  - `role`
  - `credits`
  - `referral_code`
  - `referred_by_code`
  - timestamps
- [ ] Create `tournaments` with:
  - `code`
  - `name`
  - `type`
  - `timezone`
  - `start_date_time`
  - `status`
  - `structure`
  - `scoring_rules`
  - `invite_code`
  - `created_by_user_code`
  - `supreme_admin_user_code`
  - `awards` (rank positions and prize amounts)
  - timestamps
- [ ] Create `tournament_users` with:
  - `code`
  - `tournament_code`
  - `alias`
  - `real_name`
  - `avatar`
  - `role`
  - `is_selected`
  - `selected_by_user_code`
  - timestamps
- [ ] Create `tournament_memberships` with:
  - `code`
  - `tournament_code`
  - `user_code`
  - `tournament_user_code`
  - `role`
  - `joined_at`
  - timestamps
- [ ] Create `rounds` with:
  - `code`
  - `tournament_code`
  - `name`
  - `order`
  - `type`
  - `start_date_time`
  - `deadline_date_time`
  - timestamps
- [ ] Create `matches` with:
  - `code`
  - `tournament_code`
  - `round_code`
  - `home_team`
  - `away_team`
  - `scheduled_date_time`
  - `status`
  - timestamps
- [ ] Create `predictions` with:
  - `code`
  - `tournament_code`
  - `tournament_user_code`
  - `match_code`
  - `prediction_type`
  - `predicted_outcome`
  - `predicted_home_goals`
  - `predicted_away_goals`
  - `is_locked`
  - timestamps
- [ ] Create `tournament_predictions` for non-match predictions:
  - `code`
  - `tournament_code`
  - `tournament_user_code`
  - `prediction_category`
  - `selection`
  - `is_locked`
  - timestamps
- [ ] Create `match_results` with:
  - `code`
  - `match_code`
  - `home_goals`
  - `away_goals`
  - `winner`
  - `entered_by_user_code`
  - timestamps
- [ ] Create `scores` with:
  - `code`
  - `tournament_code`
  - `tournament_user_code`
  - `match_code`
  - `prediction_code`
  - `points`
  - `calculation_details`
  - timestamps
- [ ] Create `tournament_updates` with:
  - `code`
  - `tournament_code`
  - `title`
  - `description`
  - `update_date_time`
  - `created_by_user_code`
  - timestamps
- [ ] Create `tournament_messages` with:
  - `code`
  - `tournament_code`
  - `message`
  - `expiry_date_time`
  - `created_by_user_code`
  - timestamps
- [ ] Create `message_dismissals` with:
  - `code`
  - `tournament_message_code`
  - `user_code`
  - timestamps
- [ ] Create `logs` with:
  - `code`
  - `tournament_code`
  - `user_code`
  - `user_alias`
  - `admin_type`
  - `tag`
  - `platform`
  - `section`
  - `details`
  - `created_at`
- [ ] Create `themes` with:
  - `code`
  - `name`
  - `credit_cost`
  - `theme_configuration`
  - `is_default`
  - timestamps
- [ ] Create `user_themes` with:
  - `code`
  - `user_code`
  - `theme_code`
  - `purchased_at`
  - timestamps
- [ ] Create `user_theme_selections` with:
  - `code`
  - `user_code`
  - `scope`
  - `tournament_code`
  - `theme_code`
  - timestamps
- [ ] Create `credit_transactions` with:
  - `code`
  - `user_code`
  - `amount`
  - `type`
  - `reference`
  - `status`
  - timestamps
- [ ] Create `payment_requests` with:
  - `code`
  - `user_code`
  - `credit_package`
  - `amount`
  - `payment_information`
  - `status`
  - timestamps
- [ ] Create `update_acknowledgements` with:
  - `code`
  - `user_code`
  - `app_platform`
  - `app_version`
  - `dismissed_at`
  - timestamps
- [ ] Create `tournament_departure_notices` with:
  - `code`
  - `tournament_code`
  - `departed_user_code`
  - `departed_user_alias`
  - `new_supreme_admin_user_code`
  - `notice_type`
  - `created_at`
- [ ] Create `verification_codes` with:
  - `code`
  - `user_code` or `email`
  - `verification_code`
  - `expires_at`
  - `used`
  - timestamps

## 2. Authentication and User Profile

### 2.1 Backend authentication
- [ ] Implement username and password registration.
- [ ] Hash passwords using a secure password-hashing library.
- [ ] Implement login with username and password.
- [ ] Implement code-based authentication: send a verification code to the user’s email and allow login by entering the code.
- [ ] Allow users to choose between password-based or code-based authentication when logging in.
- [ ] Issue secure authentication tokens and configure refresh or session handling.
- [ ] Protect tournament, prediction, admin, profile, and credit endpoints with authentication guards.
- [ ] Create role guards for:
  - `SUPER_ADMIN`
  - `SUPREME_ADMIN`
  - `ADMIN`
  - `PREDICTOR`
- [ ] Log every successful login in the `logs` table using the `login` tag.
- [ ] Record the login platform as `Frontend`, `Android`, or `iOS`.
- [ ] Create a default super admin account through a secure seeding or bootstrap process.
- [ ] Prevent duplicate usernames and enforce appropriate password requirements.
- [ ] Return standardized error messages from enums rather than raw strings.

### 2.2 Backend user profile
- [ ] Create endpoints to retrieve the authenticated user profile.
- [ ] Allow users to update their alias and avatar.
- [ ] Allow users to change their password after validating the current password.
- [ ] Allow a super admin to reset another user's password.
- [ ] Allow a super admin to assign another user as a super admin.
- [ ] Create a large avatar library and expose it through an avatar selection endpoint.
- [ ] Ensure user profile data is available on any device after login.

### 2.3 Frontend authentication
- [ ] Create a `SignIn` page component.
- [ ] Create a `Register` page component.
- [ ] Implement username and password login.
- [ ] Implement code-based login flow (request code by email, then enter code).
- [ ] Allow the user to choose between password-based or code-based authentication on the sign-in page.
- [ ] Store authentication state securely and restore it on page refresh.
- [ ] Redirect unauthenticated users to `Scenario & Tutorial` or sign-in where appropriate.
- [ ] Redirect authenticated users to `Tournaments` by default.
- [ ] Make the header app icon and app name navigate to `Scenario & Tutorial` when logged out and `Tournaments` when logged in.
- [ ] Add `Sign In` and `Privacy Policy` links to the public navigation menu.
- [ ] Create a `Profile` page showing username, alias, credits, and avatar.
- [ ] Allow users to edit alias, avatar, and password.
- [ ] Show clear validation and API errors using the toast system.

### 2.4 Mobile authentication
- [ ] Create a `SignInScreen`.
- [ ] Create a `RegisterScreen`.
- [ ] Implement username and password login.
- [ ] Implement code-based login flow (request code by email, then enter code).
- [ ] Allow the user to choose between password-based or code-based authentication on the sign-in screen.
- [ ] Store tokens securely using platform-appropriate secure storage.
- [ ] On first launch after installation, show the `Scenario & Tutorial` screens.
- [ ] After first launch, show the login screen when the user is not authenticated.
- [ ] After first launch, show the user's tournament list when the user is authenticated.
- [ ] Create a `ProfileScreen` showing username, alias, credits, and avatar.
- [ ] Allow users to edit alias, avatar, and password.
- [ ] Show clear validation and API errors using the toast system.

## 3. Tournament Creation and Structure

### 3.1 Backend tournament creation

- [ ] Require authentication for tournament creation.
- [ ] Set the creating user as the tournament's supreme admin.
- [ ] Generate a permanent, reusable tournament invite link or invite code.
- [ ] Allow the supreme admin to select a timezone when creating a tournament.
- [ ] Store the selected timezone and use it for all tournament-related dates, deadlines, and displayed times.
- [ ] Support tournament creation from a dropdown of known tournaments (World Cup, UEFA Euro, UEFA Champions League, UEFA Europa League, UEFA Nations League, AFC Champions League, AFC Asian Cup, CONMEBOL Libertadores, club leagues, Copa América, and similar).
- [ ] Integrate with football-data.org to fetch tournament structure data for known tournaments.
- [ ] Create the initial tournament structure from football-data.org data.
- [ ] Allow the supreme admin to edit or override any part of the imported structure.
- [ ] Support fully custom tournaments where the supreme admin manually defines:
  - tournament name
  - groups
  - knockout stages
  - rounds
  - matches
  - rules
  - scoring configuration
- [ ] Store tournament structure as configurable tournament-instance data.
- [ ] Prevent non-supreme-admin users from creating or deleting tournaments.
- [ ] Log tournament creation and structural edits in the `logs` table using the `update` tag.

### 3.2 Backend football-data integration

- [ ] Create a football-data integration service.
- [ ] Implement tournament search or selection from supported football-data tournaments.
- [ ] Fetch tournament, stage, group, team, and match data.
- [ ] Map external data into the Offside tournament, round, and match structures.
- [ ] Handle missing, partial, or changed football-data data gracefully.
- [ ] Allow the supreme admin to review and modify imported data before finalizing the tournament.
- [ ] Add error logging for football-data integration failures using the `error` tag and `Backend` platform.

### 3.3 Frontend tournament creation

- [ ] Create a `CreateTournament` page component.
- [ ] Require the user to be logged in before accessing tournament creation.
- [ ] Provide a dropdown of known tournaments.
- [ ] Provide an option to enter a custom tournament name.
- [ ] When a known tournament is selected, fetch and display the imported structure.
- [ ] Allow the supreme admin to edit or override imported tournament structure.
- [ ] When a custom tournament is selected, provide editors for:
  - groups
  - rounds
  - knockout stages
  - matches
  - rules
  - scoring settings
- [ ] Add timezone selection during tournament creation.
- [ ] Add tournament start date and time selection.
- [ ] Show the generated invite link after successful creation.
- [ ] Allow the invite link to be copied and reused.
- [ ] Display validation and API errors using toasts.

### 3.4 Mobile tournament creation
- [ ] Create a `CreateTournamentScreen`.
- [ ] Require authentication before tournament creation.
- [ ] Provide a dropdown or picker for known tournaments.
- [ ] Provide an option to enter a custom tournament name.
- [ ] Fetch and display imported tournament structure for known tournaments.
- [ ] Allow editing or overriding the imported structure.
- [ ] Provide manual structure creation for custom tournaments.
- [ ] Add timezone selection.
- [ ] Add tournament start date and time selection.
- [ ] Show and allow copying of the generated invite link.
- [ ] Display validation and API errors using toasts.

## 4. Tournament Membership and Roles

### 4.1 Backend membership
- [ ] Allow logged-in users to join a tournament through its permanent invite link.
- [ ] Validate the invite code and tournament status before allowing joining.
- [ ] Show only unselected tournament-user entries to the joining user.
- [ ] Allow the user to select one available tournament-user entry as their own.
- [ ] Prevent a tournament-user entry from being selected by more than one user.
- [ ] Allow users to change their selected tournament user only before the tournament officially starts.
- [ ] Enforce the tournament start date and time when determining whether selection changes are allowed.
- [ ] Allow the supreme admin to promote other users to tournament admin.
- [ ] Prevent anyone other than the supreme admin from promoting users to admin.
- [ ] Allow supreme admins and admins to add predictors to the tournament.
- [ ] Allow supreme admins and admins to participate as predictors.
- [ ] Clearly distinguish `SUPREME_ADMIN`, `ADMIN`, and `PREDICTOR` roles.
- [ ] Allow users and admins to leave a tournament at any time.
- [ ] Require confirmation before leaving a tournament.
- [ ] Delete all tournament-related information for the departing user after they leave.
- [ ] Create a departure notice for other tournament users.
- [ ] Before a supreme admin leaves, require selection of another admin as the new supreme admin.
- [ ] Transfer supreme-admin ownership to the selected admin.
- [ ] Delete all tournament-related information for the departing former supreme admin.
- [ ] Create a supreme-admin departure notice including the former and new supreme admin aliases.
- [ ] Allow only the supreme admin to delete an entire tournament.
- [ ] Require confirmation before tournament deletion.
- [ ] Permanently remove all related tournament information upon deletion.
- [ ] Notify all participated users when a tournament is deleted.

### 4.2 Frontend membership
- [ ] Create a `JoinTournament` page component.
- [ ] Require login before a user can join through an invite link.
- [ ] Display the tournament name and available tournament-user entries.
- [ ] Show only unselected tournament-user entries.
- [ ] Allow the user to select one available entry.
- [ ] Prevent selection changes after the tournament starts.
- [ ] Create a `Tournaments` page listing tournaments the user participates in.
- [ ] Create a `TournamentDetails` page or layout.
- [ ] Show tournament role labels and icons for supreme admins and admins.
- [ ] Add a leave-tournament action with a confirmation dialog.
- [ ] Show departure notices as modals until the user selects `Got it`.
- [ ] Show supreme-admin departure notices as modals until the user selects `Got it`.
- [ ] Show tournament deletion notices as modals until acknowledged.
- [ ] Add admin promotion controls for the supreme admin.
- [ ] Add predictor-management controls for supreme admins and admins.

### 4.3 Mobile membership
- [ ] Create a `JoinTournamentScreen`.
- [ ] Require login before joining through an invite link.
- [ ] Display only unselected tournament-user entries.
- [ ] Allow the user to select one available entry.
- [ ] Prevent selection changes after the tournament starts.
- [ ] Create a `TournamentsScreen` listing the user's tournaments.
- [ ] Create a `TournamentDetailsScreen`.
- [ ] Show role labels and icons for supreme admins and admins.
- [ ] Add a leave-tournament action with a confirmation dialog.
- [ ] Send a mobile notification when another user leaves the tournament.
- [ ] Send a mobile notification when the supreme admin leaves and a new supreme admin is selected.
- [ ] Send a mobile notification when a tournament is deleted.
- [ ] Add admin promotion controls for the supreme admin.
- [ ] Add predictor-management controls for supreme admins and admins.

## 5. Scoring Rules and Predictions

### 5.1 Backend scoring configuration
- [ ] Allow only the supreme admin to define tournament scoring rules.
- [ ] Support scoring rules defined once before the tournament starts.
- [ ] Support scoring rules defined separately per round.
- [ ] Support prediction types:
  - winner, loser, or draw
  - exact score
- [ ] Allow the supreme admin to configure points for:
  - correct winner, loser, or draw prediction
  - exact score prediction
  - correct goal difference
  - correct teams advancing to the next round
  - correct arrangement of teams in each tournament round
  - correct final tournament positions
  - top goal scorer predictions
  - best assister predictions
- [ ] Allow the supreme admin to decide which predictor ranks receive awards (for example 1st, 2nd, 3rd, and even last) and the prize amount(s) for each awarded position.
- [ ] Save scoring-rule changes as a tournament update.
- [ ] Make the initial scoring rules the first entry in `Tournament Updates`.
- [ ] Recalculate all predictor points whenever scoring conditions change.
- [ ] Make current scoring rules visible to all tournament users at all times.
- [ ] Update the publicly displayed scoring rules whenever the supreme admin changes them.

### 5.2 Backend predictions
- [ ] Create prediction endpoints for match-level predictions.
- [ ] Support prediction of winner, loser, or draw.
- [ ] Support prediction of exact score.
- [ ] Create endpoints for tournament-level predictions, including:
  - teams advancing to the next round
  - team arrangement within each round
  - final tournament positions
  - top goal scorer predictions
  - best assister predictions
- [ ] Allow users to update predictions until locked by a supreme admin or admin.
- [ ] Prevent prediction updates after locking.
- [ ] Allow supreme admins and admins to lock or unlock:
  - an individual prediction checkbox
  - a tournament-round prediction checkbox
  - all tournament prediction checkboxes
- [ ] Log every lock action using the `lock` tag.
- [ ] Log every unlock action using the `unlock` tag.
- [ ] Record the acting user, platform, tournament, prediction scope, and timestamp in each lock or unlock log.
- [ ] Allow all tournament users to view all attendants' predictions for transparency.
- [ ] Prevent cheating by ensuring prediction visibility and locking rules are enforced server-side.

### 5.3 Backend result entry and score calculation
- [ ] Allow supreme admins and admins to update match results.
- [ ] Validate result values, including goals, winner, and match status.
- [ ] Automatically recalculate every predictor's points after a result update.
- [ ] Calculate points according to the active scoring rules for the relevant round.
- [ ] Support scoring for:
  - correct outcome
  - exact score
  - correct goal difference
  - advancing teams
  - round arrangement
  - final positions
  - top scorer
  - best assister
- [ ] Store individual score records and calculation details.
- [ ] Maintain current tournament rankings.
- [ ] Recalculate rankings whenever results or scoring rules change.
- [ ] Log result updates using the `update` tag.

### 5.4 Frontend predictions and scoring
- [ ] Create a `Predictions` page component.
- [ ] Display matches, rounds, deadlines, and prediction inputs.
- [ ] Allow users to predict winner, loser, or draw.
- [ ] Allow users to predict exact scores.
- [ ] Allow users to submit tournament-level predictions.
- [ ] Prevent edits to locked predictions.
- [ ] Show lock status clearly for individual predictions, rounds, and the full tournament.
- [ ] Create a `ScoringRules` page or tournament section.
- [ ] Display current scoring rules to all users.
- [ ] Update displayed scoring rules whenever the supreme admin changes them.
- [ ] Create a `Rankings` page or tournament section.
- [ ] Display predictor aliases as `Alias (Real Name)`.
- [ ] Show points, ranks, match results, scoring breakdowns, and awards in a clean, readable layout.
- [ ] Create a `ViewPredictions` page or section showing all attendants' predictions.
- [ ] Add admin controls to lock or unlock predictions.
- [ ] Add admin controls to enter or update match results.
- [ ] Show result-update and recalculation feedback using toasts.

### 5.5 Mobile predictions and scoring
- [ ] Create a `PredictionsScreen`.
- [ ] Display matches, rounds, deadlines, and prediction inputs.
- [ ] Allow users to predict winner, loser, or draw.
- [ ] Allow users to predict exact scores.
- [ ] Allow users to submit tournament-level predictions.
- [ ] Prevent edits to locked predictions.
- [ ] Show lock status clearly for individual predictions, rounds, and the full tournament.
- [ ] Create a `ScoringRulesScreen`.
- [ ] Display current scoring rules to all users.
- [ ] Create a `RankingsScreen`.
- [ ] Display predictor aliases as `Alias (Real Name)`.
- [ ] Show points, ranks, match results, scoring breakdowns, and awards.
- [ ] Create a `ViewPredictionsScreen` showing all attendants' predictions.
- [ ] Add admin controls to lock or unlock predictions.
- [ ] Add admin controls to enter or update match results.
- [ ] Show result-update and recalculation feedback using toasts.

## 6. Tournament Updates, Messages, and Logs

### 6.1 Backend tournament updates

- [ ] Create a `Tournament Updates` domain and endpoints.
- [ ] Save every scoring-condition change as a tournament update.
- [ ] Save the initial scoring rules as the first tournament update.
- [ ] Display updates in descending order by update date.
- [ ] Include the update date in each update record.
- [ ] Notify web users when a tournament update occurs.
- [ ] Notify mobile users through a push notification when a tournament update occurs.
- [ ] Use the notification text:
  - `Tournament <tournament name> is updated on <date of update> and can be seen in the Tournament Updates section.`
- [ ] Open the tournament's `Tournament Updates` section when the mobile notification is tapped.
- [ ] Recalculate user points whenever scoring conditions are changed.

### 6.2 Backend tournament messages

- [ ] Allow supreme admins to create a tournament message with an expiry date.
- [ ] Replace the previous message whenever a new message is created.
- [ ] Ensure only the newest active message is displayed.
- [ ] Show the message to each user when entering the related tournament.
- [ ] Continue showing the message until it expires or the user selects `Don't show this notification again`.
- [ ] Store per-user message dismissal state.
- [ ] Prevent dismissed messages from appearing again unless a new message replaces them.

### 6.3 Backend logs

- [ ] Create a centralized logging service.
- [ ] Store tournament edits in the `logs` table using the `update` tag.
- [ ] Store frontend, mobile, and backend errors in the `logs` table using the `error` tag.
- [ ] Store lock actions using the `lock` tag.
- [ ] Store unlock actions using the `unlock` tag.
- [ ] Store login events using the `login` tag.
- [ ] Include the following fields in update logs:
  - edited user's alias
  - admin type
  - edited section
  - date and time
  - other relevant details
- [ ] Add a `platform` column to the `logs` table.
- [ ] Use `Frontend`, `Android`, and `iOS` for update logs.
- [ ] Use `Backend`, `Frontend`, `Android`, and `iOS` for error logs.
- [ ] Use `Frontend`, `Android`, and `iOS` for lock and unlock logs.
- [ ] Use `Frontend`, `Android`, and `iOS` for login logs.
- [ ] Provide tournament log listing endpoints for supreme admins and admins.
- [ ] Support filtering logs by:
  - tag
  - platform
  - user
  - date range
  - section
  - tournament

### 6.4 Frontend updates, messages, and logs
- [ ] Add a `Tournament Updates` menu item to each tournament.
- [ ] Create a `TournamentUpdates` page or section.
- [ ] Display updates in descending order by update date.
- [ ] Show the update date for each update.
- [ ] Show a modal every time the user enters a tournament with an unseen update.
- [ ] Use the modal text:
  - `The tournament is updated on <date of update> and can be seen in the Tournament Updates section.`
- [ ] Keep showing the modal until the user selects `Got it`.
- [ ] Create a tournament message modal.
- [ ] Show active tournament messages on tournament entry.
- [ ] Continue showing the message until it expires or the user selects `Don't show this notification again`.
- [ ] Create a `TournamentLogs` page or section for supreme admins and admins.
- [ ] Display logs in a table.
- [ ] Add filters for tag, platform, user, date range, section, and tournament.
- [ ] Show clear admin identification labels and icons.

### 6.5 Mobile updates, messages, and logs

- [ ] Add a `Tournament Updates` menu item or screen entry to each tournament.
- [ ] Create a `TournamentUpdatesScreen`.
- [ ] Display updates in descending order by update date.
- [ ] Show the update date for each update.
- [ ] Send a push notification when a tournament update occurs.
- [ ] Open the `TournamentUpdatesScreen` when the update notification is tapped.
- [ ] Create a tournament message modal.
- [ ] Show active tournament messages on tournament entry.
- [ ] Continue showing the message until it expires or the user selects `Don't show this notification again`.
- [ ] Create a `TournamentLogsScreen` for supreme admins and admins.
- [ ] Display logs in a filterable list or table.
- [ ] Send error logs to the backend using the `error` tag and the appropriate mobile platform value.
- [ ] Show clear admin identification labels and icons.

## 7. Notifications and Online Presence

### 7.1 Backend notifications

- [ ] Create a notification service for web and mobile notifications.
- [ ] Support tournament-update notifications.
- [ ] Support user-departure notifications.
- [ ] Support supreme-admin-change notifications.
- [ ] Support tournament-deletion notifications.
- [ ] Store mobile push tokens securely.
- [ ] Send mobile push notifications for relevant tournament events.
- [ ] Ensure notification payloads include enough data to open the correct tournament screen or section.
- [ ] Implement an online-user presence service.
- [ ] Track web online users separately from mobile online users.
- [ ] Expose online-user counts and optionally online-user identity data where appropriate.

### 7.2 Frontend online indicator

- [ ] Add a small online-users indicator in a suitable UI location.
- [ ] Expand the indicator on mouse hover.
- [ ] Collapse the indicator on mouse out.
- [ ] Show separate sections for:
  - web online users count
  - mobile online users count
- [ ] Keep the indicator visually subtle and non-intrusive.

### 7.3 Mobile online indicator

- [ ] Add a small online-users indicator in a suitable screen location.
- [ ] Expand the indicator on tap.
- [ ] Collapse the indicator when the user taps elsewhere.
- [ ] Show separate sections for:
  - web online users count
  - mobile online users count
- [ ] Keep the indicator visually subtle and non-intrusive.

## 8. Export, Branding, and Public Pages

### 8.1 Backend tournament export
- [ ] Add an export endpoint for tournament structure and results.
- [ ] Support PDF export.
- [ ] Support JPG export.
- [ ] Generate a professional, well-structured export layout.
- [ ] Include tournament name, structure, participants, results, rankings, and relevant scoring information.
- [ ] Return the generated file in a format suitable for web download and mobile sharing.
- [ ] Handle export errors with backend error logs.

### 8.2 Frontend export
- [ ] Add an `Export Tournament` menu item inside each tournament.
- [ ] Let the user choose PDF or JPG.
- [ ] Download the selected file in the web app.
- [ ] Show export progress, success, and error states.
- [ ] Use a professional export design.

### 8.3 Mobile export
- [ ] Add an `Export Tournament` menu item inside each tournament.
- [ ] Let the user choose PDF or JPG.
- [ ] Allow the user to share the exported file without requiring storage permission.
- [ ] Use the platform share sheet or equivalent native sharing mechanism.
- [ ] Show export progress, success, and error states.
- [ ] Use a professional export design.

### 8.4 Ko-fi and GitHub
- [ ] Add a circular Ko-fi SVG icon in an appropriate section of the web app.
- [ ] Expand the Ko-fi icon on hover in the web app.
- [ ] Show `Buy me a koffee` on hover.
- [ ] Open the owner's Ko-fi profile in a new browser tab when clicked.
- [ ] Add a circular Ko-fi SVG icon in an appropriate section of the mobile app.
- [ ] Expand the Ko-fi icon on tap in the mobile app.
- [ ] Collapse the Ko-fi icon when the user taps elsewhere.
- [ ] Open the Ko-fi profile in an external browser when tapped.
- [ ] Add the `2is1` GitHub organization link to the web footer.
- [ ] Open the GitHub organization page in a new browser tab.
- [ ] Add the `2is1` GitHub organization link to the mobile app footer or menu.
- [ ] Open the GitHub organization page in an external browser.

### 8.5 Confidentiality and privacy
- [ ] Add a confidentiality notice at the bottom of the web `Scenario & Tutorial` page.
- [ ] Use the notice text:
  - `Users' information is kept confidential on the app servers and will not be used for any other purpose or sold to third parties.`
- [ ] Show the confidentiality notice every time the user enters the website until they select `Got it`.
- [ ] Always display the confidentiality notice on the `Privacy Policies` page as a policy.
- [ ] Create a `PrivacyPolicies` component and page.
- [ ] Make the Privacy Policies page accessible before login.
- [ ] Write appropriate privacy policies covering data collection, storage, usage, user rights, and third-party services.
- [ ] Add the same privacy-policy access point to the mobile app.

### 8.6 App icon and branding
- [ ] Design an app icon that clearly represents the football prediction purpose.
- [ ] Export the icon in ICO format.
- [ ] Export the icon in JPG format.
- [ ] Add the icon to the web app favicon and metadata.
- [ ] Add the icon to the Android and iOS app configurations.
- [ ] Use the icon consistently in advertisements and social-media assets.

## 9. Navigation, Themes, and UX

### 9.1 Web navigation
- [ ] Make `Scenario & Tutorial` the first page of the website.
- [ ] Create a static `Scenario & Tutorial` page with appropriate images.
- [ ] Add `Sign In` and `Privacy Policy` links to the menu.
- [ ] Use SPA navigation for all other web screens.
- [ ] Add a hamburger menu for small screens.
- [ ] Add the following menu items:
  - `Scenario & Tutorial`
  - `Discord`
- [ ] Create a `Discord` screen or external Discord destination.
- [ ] Ensure header navigation returns to the correct default destination based on authentication state.

### 9.2 Mobile navigation
- [ ] Show `Scenario & Tutorial` screens on first launch after installation.
- [ ] Show login screen when not authenticated after first launch.
- [ ] Show tournament list when authenticated after first launch.
- [ ] Add a hamburger menu or drawer for small-screen navigation.
- [ ] Add the following menu items:
  - `Scenario & Tutorial`
  - `Discord`
- [ ] Create a `Discord` screen or external Discord destination.
- [ ] Ensure header navigation returns to the correct default destination based on authentication state.

### 9.3 Themes
- [ ] Support `Light`, `Default`, and `Dark` themes.
- [ ] Make `Default` follow the device's default theme.
- [ ] Add extra themes unlockable with OS credits.
- [ ] Provide at least two themes for each credit level:
  - 5 OS credits
  - 10 OS credits
  - 15 OS credits
- [ ] Allow supreme admins to select any available theme for their tournament without spending credits.
- [ ] Allow users to select a theme for the entire app.
- [ ] Allow users to select a separate theme for each tournament they participate in.
- [ ] Deduct required credits when a user confirms a theme purchase.
- [ ] Grant permanent ownership of unlocked themes.
- [ ] Allow previously unlocked themes to be selected again without additional credit cost.
- [ ] Apply selected themes consistently across web and mobile interfaces.

### 9.4 Error handling and toasts
- [ ] Implement a configurable toast component in the frontend.
- [ ] Implement a configurable toast component in the mobile app.
- [ ] Support error, warning, and info message types.
- [ ] Use a unique background color for each message type.
- [ ] Make toast duration configurable in the toast model or appropriate to message length.
- [ ] Display API, validation, network, and permission errors through toasts.
- [ ] Use separate enums for:
  - error messages
  - warning messages
  - other messages
- [ ] Do not use raw message strings in frontend, mobile, or backend code.

## 10. OS Credits, Referrals, and Payments

### 10.1 Backend credits
- [ ] Create OS credit balances for users.
- [ ] Create credit transaction records for every credit change.
- [ ] Award 5 OS credits to a referral-code owner for each new user who registers using that code.
- [ ] Start new users with 0 OS credits.
- [ ] Prevent duplicate or fraudulent referral rewards.
- [ ] Create credit packages:
  - $3 for 5 OS credits
  - $5 for 10 OS credits
  - $6 for 15 OS credits
- [ ] Create payment-request records.
- [ ] Allow users to submit payment information and username.
- [ ] Send or direct payment submissions to `me@ashkandev.com`.
- [ ] Allow the default super admin to review and verify payment requests.
- [ ] Allow the super admin to manually add credits after verification.
- [ ] Log credit grants and payment-status changes.

### 10.2 Frontend credits
- [ ] Show the user's credit balance in the profile and relevant menu areas.
- [ ] Create a `Buy Credits` page or section.
- [ ] Display the three credit packages and prices.
- [ ] Explain the manual payment and verification process.
- [ ] Provide a payment-information submission flow.
- [ ] Open the payment email flow to `me@ashkandev.com`.
- [ ] Show pending, approved, and rejected payment states.
- [ ] Create a theme-store section.
- [ ] Show locked and unlocked themes.
- [ ] Show credit cost for each locked theme.
- [ ] Require confirmation before purchasing a theme.
- [ ] Deduct credits after confirmation.
- [ ] Allow users to select an app-level theme.
- [ ] Allow users to select a separate theme for each tournament.

### 10.3 Mobile credits
- [ ] Show the user's credit balance in the profile and relevant menu areas.
- [ ] Create a `BuyCreditsScreen`.
- [ ] Display the three credit packages and prices.
- [ ] Explain the manual payment and verification process.
- [ ] Provide a payment-information submission flow.
- [ ] Open the payment email flow to `me@ashkandev.com`.
- [ ] Show pending, approved, and rejected payment states.
- [ ] Create a theme-store screen.
- [ ] Show locked and unlocked themes.
- [ ] Show credit cost for each locked theme.
- [ ] Require confirmation before purchasing a theme.
- [ ] Deduct credits after confirmation.
- [ ] Allow users to select an app-level theme.
- [ ] Allow users to select a separate theme for each tournament.

### 10.4 Referral system
- [ ] Generate a unique referral code for every user.
- [ ] Display the user's referral code in the profile or referral section.
- [ ] Allow users to copy and share their referral code or referral link.
- [ ] Attribute new registrations to the correct referral-code owner.
- [ ] Award 5 OS credits to the referral-code owner for each valid new registration.
- [ ] Prevent self-referral and duplicate reward claims.
- [ ] Show referral earnings and credit history to users.

## 11. Versioning and Update Notifications

### 11.1 Version configuration
- [ ] Create a `versions.json` file containing:
  - React web app version
  - React Native mobile app version
- [ ] Create an `updates.txt` file to store update information.
- [ ] Maintain version numbers consistently across releases.
- [ ] Display the React app version in the web app.
- [ ] Display the React Native app version in the mobile app.
- [ ] Show the version in the menu, footer, or both.

### 11.2 Update notifications
- [ ] Detect when the React web version increases.
- [ ] Detect when the React Native version increases.
- [ ] Show an update notification when the user enters the app.
- [ ] Continue showing the notification until the user selects `Don't show this next time`.
- [ ] Show the notification again when either the React or React Native version increases.
- [ ] Store update acknowledgement state per user and platform.
- [ ] Display relevant update information from `updates.txt`.

## 12. SEO, Accessibility, and Quality

### 12.1 Web SEO and AEO
- [ ] Implement full SEO requirements for the web app.
- [ ] Add unique page titles and meta descriptions.
- [ ] Add canonical URLs.
- [ ] Add Open Graph and Twitter Card metadata.
- [ ] Add structured data where appropriate.
- [ ] Create an XML sitemap.
- [ ] Create a `robots.txt` file.
- [ ] Implement semantic HTML headings and landmarks.
- [ ] Ensure meaningful alt text for images.
- [ ] Ensure keyboard navigation and focus visibility.
- [ ] Implement AEO-friendly content structure, clear headings, concise answers, and authoritative explanations.
- [ ] Test SEO metadata across key public and authenticated routes.

### 12.2 RTL support

- [ ] Support right-to-left languages, including Persian, in the frontend.
- [ ] Support right-to-left languages, including Persian, in the mobile app.
- [ ] Ensure all database string columns support RTL content.
- [ ] Test layouts, navigation, menus, tables, modals, forms, and exports in RTL mode.
- [ ] Ensure icons, progress indicators, and directional UI elements behave correctly in RTL.

### 12.3 Testing

- [ ] Write backend unit tests for auth, tournaments, membership, predictions, scoring, results, updates, messages, logs, credits, and exports.
- [ ] Write backend integration tests for critical API flows.
- [ ] Write frontend component tests for key screens and interactions.
- [ ] Write frontend end-to-end tests for sign-in, tournament creation, joining, predictions, rankings, and updates.
- [ ] Write mobile component tests for key screens and interactions.
- [ ] Write mobile end-to-end tests for sign-in, tournament creation, joining, predictions, rankings, and notifications.
- [ ] Test timezone behavior across tournament creation, deadlines, results, and displays.
- [ ] Test role-based access for super admin, supreme admin, admin, and predictor.
- [ ] Test lock and unlock behavior.
- [ ] Test score recalculation after result and scoring-rule changes.
- [ ] Test tournament deletion and data cleanup.
- [ ] Test RTL layouts and Persian text rendering.

## 13. Final Acceptance Checklist

- [ ] Users can register, sign in with password or verification code, choose an alias, and choose an avatar.
- [ ] Users can create tournaments and become supreme admins.
- [ ] Supreme admins can create known or custom tournaments.
- [ ] Known tournaments can import structure from football-data.org.
- [ ] Supreme admins can edit imported structures and manually define custom structures.
- [ ] Tournament timezone is selected at creation and applied consistently.
- [ ] Permanent invite links allow logged-in users to join tournaments.
- [ ] Users select an unselected tournament-user entry when joining.
- [ ] Users can change their selected tournament user only before the tournament starts.
- [ ] Supreme admins can promote users to admin.
- [ ] Supreme admins and admins can add predictors.
- [ ] Supreme admins and admins can participate as predictors.
- [ ] Supreme admins define per-round or tournament-wide scoring rules.
- [ ] Scoring rules support all required prediction and bonus-point categories.
- [ ] Supreme admins can define awards (rank positions and prize amounts).
- [ ] Initial scoring rules appear as the first `Tournament Updates` entry.
- [ ] Supreme admins and admins can update match results.
- [ ] Points and rankings recalculate automatically after result changes.
- [ ] Users can view all attendants' predictions.
- [ ] Supreme admins and admins can lock or unlock predictions at individual, round, and tournament levels.
- [ ] Lock and unlock actions are logged.
- [ ] Tournament edits, errors, logins, locks, and unlocks are stored in the `logs` table.
- [ ] Logs include platform, tag, user, section, timestamp, and relevant details.
- [ ] Supreme admins and admins can view and filter tournament logs.
- [ ] Tournament updates are shown in descending date order.
- [ ] Web users see update modals until selecting `Got it`.
- [ ] Mobile users receive update notifications that open the updates section.
- [ ] Supreme admins can create expiring tournament messages.
- [ ] New messages replace previous messages.
- [ ] Users can dismiss messages until a new message is created.
- [ ] Tournaments can be exported as PDF or JPG.
- [ ] Web exports download, mobile exports share without storage permission.
- [ ] Ko-fi and GitHub organization links work correctly.
- [ ] Privacy Policies page is accessible before login.
- [ ] Confidentiality notice appears until acknowledged and remains on the Privacy Policies page.
- [ ] App icon is available in ICO and JPG formats.
- [ ] Light, Default, and Dark themes work correctly.
- [ ] Extra themes are unlockable with OS credits.
- [ ] Supreme admins can choose tournament themes without spending credits.
- [ ] Users can select app-level and per-tournament themes.
- [ ] Referral codes award 5 OS credits per valid new registration.
- [ ] Credit packages, manual payment verification, and credit grants work correctly.
- [ ] Users can leave tournaments, with confirmation and data cleanup.
- [ ] Supreme-admin departure requires selecting a new supreme admin.
- [ ] Tournament deletion is restricted to the supreme admin and permanently removes related data.
- [ ] Version notifications appear when app versions increase.
- [ ] Web and mobile versions are displayed in the UI.
- [ ] Hamburger menu works on small screens.
- [ ] Scenario & Tutorial and Discord menu items are available.
- [ ] RTL support works across web, mobile, and database string fields.
- [ ] Error, warning, and info toasts work with configurable duration and distinct colors.
- [ ] All user-facing and system messages use enums rather than raw strings.
- [ ] Full SEO and AEO requirements are implemented for the web app.
- [ ] Models, enums, interfaces, and services are created and maintained independently in backend, frontend, and mobile layers.
