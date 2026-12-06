Football Prediction Platform App PRD

I want to build a Football Prediction Platform called **Offside**.

**Project structure**

- Each platform lives in its own folder and GitHub repo, using `master` as the main branch.
- Repo names:
  - `offside-backend`
  - `offside-frontend`
  - `offside-mobile`

- **Frontend**
  - Create one component per screen.
  - Add sub-components where needed.
  - Follow standard UI/UX principles:
    - Consistent theme
    - Clear font choices and sizes
    - Proper paddings and margins

- **Backend**
  - Create one controller per screen or per domain (e.g., auth, tournaments, predictions).

- **Frontend** & **Backend**
  - Organize models, enums, interfaces, and services by domain.

### `src/assets`

- Store all asset files here (icons, images, etc.).
- Prefer SVG files over large raster images.

**Timezone**

- The supreme admin selects the timezone when creating the tournament.  
- This timezone is used for all tournament-related times and deadlines.

The Offside app must support any football tournament, such as:

- World Cup, UEFA Euro, UEFA Champions League, UEFA Europa League, UEFA Nations League  
- AFC Champions League, AFC Asian Cup  
- CONMEBOL Libertadores  
- Club leagues in Asia, Europe, and South America  
- Copa América, and similar tournaments  

**Tournament creation**

- Users must be logged in to create a tournament.

When creating a tournament, the supreme admin can:

1. **Choose from a dropdown** of known tournaments (e.g., “UEFA Champions League”, “AFC Asian Cup”), or  
2. **Enter a custom tournament name** and design the structure manually.

If the supreme admin selects a tournament from the dropdown:

- The app fetches the tournament structure from football-data.org website data source.  
- The app creates the initial tournament structure based on that data.  
- The supreme admin can then edit or override any part of the structure.  

If the supreme admin enters a custom name:

- They manually define the entire tournament structure (groups, knockout stages, rules, etc.).  

All of this must be configurable per tournament instance.

**Timezone**

- The supreme admin selects the timezone when creating the tournament.  
- This timezone is used for all tournament-related times and deadlines.

**App style**

- The overall look and feel should be similar to the **Tricount** app.

**Tournament and user rules**

**1. The user who creates a tournament becomes its ***supreme admin***.**

**2. After creating the tournament, the app generates an ***invite link***.**

- This link is permanent and can be reused to invite new users.
- Users must be logged in before they can join a tournament via the link.  

**3. Only the supreme admin can promote other users to ***admin*** in that tournament.**

**4. Implement a simple, secure auth system:**

- Login with **username + password**.
- Implement a code-based authentication process too. The app will send a verification code to the user’s email, and the user can enter this code in the app to log in.
- Allow users to choose between password-based or code-based authentication when logging in.
- Users can choose an **alias** and an **avatar**.  
- The alias is shown inside tournaments after the user joins.  
- Provide a large set of avatars for users to choose from.

**5. Admins also can add ***predictors*** to the tournament.**

- Supreme admin and admins can also participate as predictors.

**6. After clicking the join link and selecting a tournament, users see a ***list of tournament users*** created by the supreme admin and admins.**

- Each user selects one of these tournament-user entries as “their” user.  

**7. In this selection list, show only ***unselected*** tournament users to the current user.**

**8. Users can change their selected tournament user ***only before*** the tournament officially starts.**

- The supreme admin sets the tournament start date and time.  
- In ranking tables, show: `Alias (Real Name)` so everyone can identify the real person.  

**9. Add a small ***online users indicator*** in a suitable place in the UI:**

- On web: expand on **hover**, collapse on **mouse out**.  
- On mobile: expand on **tap**, collapse when tapping elsewhere.  
- The expanded view shows **web online users number** and **mobile online users number** in separate sections.  

**10. Only the supreme admin defines tournament scoring rules (which can differ per round):**

- **Prediction type**  
  - Predict winner/loser/draw, and/or the exact score.  
  - Points for each case are set by the supreme admin.  
- **Points system (all optional, chosen by supreme admin)**  
  - Correct winner/loser/draw prediction  
  - Exact score prediction  
  - Correct goal difference  
  - Correct prediction of teams advancing to the next round  
  - Correct arranging teams in each round of the tournament
  - Correct final positions of teams in the tournament  
  - Top goal scorer(s) prediction  
  - Best assister(s) prediction  
- The supreme admin can define these points:
  - Per round, or  
  - Once before the tournament starts.  
- The default scoring rules set by the supreme admin must appear as the first entry in the **“Tournament Updates”** section.

**11. Only the supreme admin decides:**

- Which predictor ranks receive awards (e.g., 1st, 2nd, 3rd and even last).  
- The prize amount(s) for each awarded position.

**12. Supreme admin or any admin can update match results.**

- The app automatically recalculates every predictor’s points.  
- Display the results and rankings in a clean, well-structured layout (design details are up to you, but should be clear and readable).

**13. Tournament Editing and Logs**

- Supreme admins and other admins can edit the tournament.
- Log all tournament edits made by supreme admins or admins in the `logs` table using the `update` tag.
- Each update log should include the edited user's Alias, admin type, edited section, date and time, and other relevant details.
- Log frontend, mobile, and backend errors in the same `logs` table using the `error` tag.
- Supreme admins and other admins should be able to view the tournament logs in a table with appropriate filters.

**14. Tournament Updates**

- Add a `Tournament Updates` menu item to each tournament to show changes made by the supreme admin to the tournament's scoring conditions.
- Display updates in descending order by update date and show the update date.
- In the web app, show a modal every time the user enters the tournament until they click `Got it`:

  > The tournament is updated on < date of update > and can be seen in the `Tournament Updates` section.
- In the mobile app, send a notification:

  > Tournament < tournament name > is updated on < date of update > and can be seen in the `Tournament Updates` section.
- When the user taps the mobile notification, open the tournament's `Tournament Updates` section.
- Recalculate user points when scoring conditions are changed.

**15. Export Tournament**

- Add a menu item inside each tournament to export the tournament structure and results as either PDF or JPG, based on the user's choice.
- Use a well-structured and professional design.
- The web app should download the file.
- The mobile app should allow the user to share the file without requiring storage permission.

**16. PostgreSQL Database**

- Users should be able to see their participated tournaments after logging in from any device.

**17. Tournament Messages**

- Supreme admins can create a message with an expiry date for a tournament.
- Show the message to each user in a modal when they enter the related tournament.
- Continue showing the modal until the message expires or the user selects `Don't show this notification again`.
- If the supreme admin creates a new message, it should replace the previous message, and only the new message should be displayed.

**18. Ko-fi**

- Show a Ko-fi circular svg icon in an appropriate section of the app.
- On the web app, expand the icon and show `Buy me a koffee` when the user hovers over it.
- On mobile, expand it when the user taps it and collapse it when they tap elsewhere.
- Clicking or tapping the `Buy me a koffee` should open my Ko-fi profile in a new browser tab.

**19. GitHub Organization**

- Show the `2is1` GitHub organization link in the footer.
- Clicking or tapping the link should open the GitHub organization page in a new browser tab.

**20. Confidentiality Notice**

- Add a notice at the bottom of the web version's `Scenario & Tutorial` page:

  > Users' information is kept confidential on the app servers and will not be used for any other purpose or sold to third parties.
- Show this notice every time the user enters the website until they click `Got it`.
- Always show this notice on the `Privacy Policies` page as a policy.

**21. Privacy Policies**

- Create a `Privacy Policies` component and page with appropriate privacy policies for the app.
- Make the Privacy Policies page accessible before login.

**22. App Icon**

- Create an appropriate app icon that clearly represents the app's purpose.
- Provide the icon in ICO and JPG formats for use in advertisements and social media.

**23. Header Navigation**

- Clicking or tapping the app icon or app name in the header should return the user to:

  - `Scenario & Tutorial` if the user is not logged in.
  - `Tournaments` if the user is logged in.

**24. App Versions and Update Notifications**

* Create a `versions.json` file containing the React web app version and React Native mobile app version.
* Use `updates.txt` to store update information.
* Notify users about updates when the React and/or React Native version increases.
* Show the update notification when the user enters the app until they select `Don't show this next time`.
* Show the notification again when the React version and/or React Native version increases.
* Display the React app version in the web app and the React Native app version in the mobile app, using the version information from `versions.json`.
* Display the version in the menu, footer, or both.

**25. Leaving a Tournament**

* Users and admins can leave a tournament when ever they want.
* Ask for confirmation before leaving.
* Delete all information related to that user from the tournament after they leave.
* Notify other users about the departure:

  * **Web:** Show a modal saying:

    > The user <User Alias (User Name in the Tournament)> has left the tournament.

    Show it every time other users enter the tournament until they click `Got it`.
  * **Mobile:** Send a notification saying:

    > The user <User Alias (User Name in the Tournament)> has left the tournament <Tournament Name>.

**26. Supreme Admin Leaving a Tournament**

* Before leaving, the supreme admin must select another admin as the new supreme admin.
* Delete all information related to the previous supreme admin from the tournament after they leave.
* Notify other users:

  * **Web:** Show a modal saying:

    > The supreme admin < User Alias > has left the tournament and the new supreme admin is < User Alias >.

    Show it every time other users enter the tournament until they click `Got it`.
  * **Mobile:** Send a notification saying:

    > The supreme admin < User Alias > has left the tournament and the new supreme admin is < User Alias >.

**27. Themes**

* Support `Light`, `Default`, and `Dark` themes.
* `Default` should follow the device's default theme.

**28. Prediction Locking**

* Users can update their predictions until a supreme admin or admin locks them.
* Supreme admins and admins can lock or unlock:

  * Individual prediction checkbox.
  * Tournament round prediction checkbox.
  * All tournament prediction checkbox.
* Log all lock and unlock actions in the `logs` table using the `lock` and `unlock` tags.

**29. Admin Identification**

* Clearly identify supreme admins and admins to other users using appropriate svg icons and/or labels such as `Supreme Admin` and `Admin`.

**30. Scoring Rules**

* Make the tournament prediction scoring rules available to all users at all times.
* Update the displayed rules whenever the supreme admin changes them.

**31. View Predictions**

* All users can view all attendants' predictions to provide transparency and prevent cheating.

**32. Website and Mobile App Entry Screens**

* The first page of the website should be the `Scenario & Tutorial` page.
* The page content should include appropriate images and `Sign In` and `Privacy Policy` links in the menu.
* The `Scenario & Tutorial` page should be a static page.
* All other web app screens should use SPA navigation.
* The first time the mobile app is opened after installation, show the `Scenario & Tutorial` screens.
* After that:

  * Show the login screen if the user is not logged in.
  * Show the user's tournament list if the user is already logged in.

**33. SEO and AEO**

* Implement full SEO and AEO requirements for the web app.

**34. Message Enums**

* Do not use raw message strings in the code.
* Use separate enums for:

  * Error messages.
  * Warning messages.
  * Other messages.

**35. Log Platform**

* Add a `platform` column to the `logs` table.
* Use the following platform values:

  * **Update logs:** `Frontend`, `Android`, `iOS`.
  * **Error logs:** `Backend`, `Frontend`, `Android`, `iOS`.
  * **Lock/Unlock logs:** `Frontend`, `Android`, `iOS`.
  * **Login logs:** `Frontend`, `Android`, `iOS`.

**36. Error Handling and Toasts**

Implement error handling in the frontend and mobile app. Use a configurable toast component to display error, warning, and info messages. Toast duration should be configurable in the toast model or should be appropriate for the message length. Use a unique background color for each message type.

**37. Extra App Themes**

Add extra app themes that users can unlock with OS credits. Provide at least two themes for each credit level:

* 5 OS credits
* 10 OS credits
* 15 OS credits

Supreme admins can select any available theme for their tournament without spending credits.

**38. Referral System**

Give each user a unique referral code. The code owner earns 5 OS credits for every new user who registers using their code. New users start with 0 OS credits.

**39. Purchasing OS Credits**

Users can purchase OS credits as follows:

* $3 for 5 OS credits
* $5 for 10 OS credits
* $6 for 15 OS credits

Payments should use one of the payment methods specified by the 2is1 organization. Users must email their payment information and username to [me@ashkandev.com](mailto:me@ashkandev.com). The app team will verify the payment and manually add the credits. The app must have a default super admin account to manage this.

**40. Theme Ownership**

When a user confirms a theme, deduct the required credits from their balance. Once unlocked, the user owns the theme permanently and can select it again without spending additional credits.

**41. Hamburger Menu**

Add a hamburger menu for small screens.

**42. Super Admin Management**

A super admin can assign another user as a super admin.

**43. Menu Items**

Add the following menu items:

* **Scenario & Tutorial**, available after login and navigating to the `Scenario & Tutorial` page.
* **Discord**, which opens the app's `Discord` screen.

**44. Database Identifiers**

Use a GUID `code` column as the unique identifier instead of numeric IDs for every row in all database tables.

**45. Theme Selection**

Users can select a theme for the entire app and a separate theme for each tournament they participate in.

**46. User Profile**

Add a **Profile** section where users can view their username, Alias, credits, and avatar. Users can edit their Alias and avatar, and their password.

**47. Password Reset**

A super admin can reset a user's password.

**48. RTL Language Support**

The frontend, mobile app, and all string columns in the database must support right-to-left languages, such as Persian.

**49. Tournament Deletion**

Only the supreme admin can delete an entire tournament. Require confirmation before deletion. Deleting a tournament must permanently remove all related information and the app should notify the tournament deletion to all participated users in that tournament.

**50. Login Logging**

Log every user login in the `logs` table using the `login` tag.