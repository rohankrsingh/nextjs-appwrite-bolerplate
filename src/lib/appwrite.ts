import conf from './config';
import { Client, Account, ID, OAuthProvider } from "appwrite";

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
    }

    async createAccount({ email, password, name }: { email: string; password: string; name: string }) {
        try {
            // Latest Appwrite SDK: create(userId, email, password, name)
            const userAccount = await this.account.create(
                ID.unique(),
                email,
                password,
                name
            );

            if (userAccount) {
                // Auto-login after successful signup
                return this.login({ email, password });
            } else {
                return userAccount;
            }
        } catch (error) {
            throw error;
        }
    }

    async login({ email, password }: { email: string; password: string }) {
        try {
            // Latest method: createEmailPasswordSession
            return await this.account.createEmailPasswordSession(email, password);
        } catch (error) {
            throw error;
        }
    }

    async loginGoogle(successUrl?: string, failureUrl?: string) {
        try {
            const success = successUrl || `${window.location.origin}/dashboard`;
            const failure = failureUrl || `${window.location.origin}/signup`;

            // Latest OAuth2 method with scopes
            await this.account.createOAuth2Session(
                OAuthProvider.Google,
                success,
                failure,
                [] // scopes - optional, empty for default Google scopes
            );
        } catch (error) {
            console.error("Error during Google login:", error);
            throw error;
        }
    }

    async loginGithub(successUrl?: string, failureUrl?: string) {
        try {
            const success = successUrl || `${window.location.origin}/dashboard`;
            const failure = failureUrl || `${window.location.origin}/signup`;

            await this.account.createOAuth2Session(
                OAuthProvider.Github,
                success,
                failure
            );
        } catch (error) {
            console.error("Error during GitHub login:", error);
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            // Latest method: get() - returns current user
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite service :: getCurrentUser :: error", error);
            return null;
        }
    }

    async getSession() {
        try {
            // Get current session
            return await this.account.getSession('current');
        } catch (error) {
            console.log("Appwrite service :: getSession :: error", error);
            return null;
        }
    }

    async logout() {
        try {
            // Latest method: deleteSessions() - logout from all sessions
            await this.account.deleteSessions();
        } catch (error) {
            console.log("Appwrite service :: logout :: error", error);
            throw error;
        }
    }

    async logoutCurrentSession() {
        try {
            // Logout from current session only
            await this.account.deleteSession('current');
        } catch (error) {
            console.log("Appwrite service :: logoutCurrentSession :: error", error);
            throw error;
        }
    }

    async updateAccountName(name: string) {
        try {
            // Latest method: updateName
            return await this.account.updateName(name);
        } catch (error) {
            console.log("Appwrite service :: updateAccountName :: error", error);
            throw error;
        }
    }

    async updateAccountEmail(email: string, password: string) {
        try {
            // Update email requires current password
            return await this.account.updateEmail(email, password);
        } catch (error) {
            console.log("Appwrite service :: updateAccountEmail :: error", error);
            throw error;
        }
    }

    async updateAccountPassword(password: string, oldPassword: string) {
        try {
            // Latest method: updatePassword(newPassword, oldPassword)
            return await this.account.updatePassword(password, oldPassword);
        } catch (error) {
            console.log("Appwrite service :: updateAccountPassword :: error", error);
            throw error;
        }
    }

    async getUserPref() {
        try {
            // Latest method: getPrefs
            return await this.account.getPrefs();
        } catch (error) {
            console.log("Appwrite service :: getUserPref :: error", error);
            throw error;
        }
    }

    async updateUserPref(prefs: Record<string, any>) {
        try {
            // Latest method: updatePrefs
            return await this.account.updatePrefs(prefs);
        } catch (error) {
            console.log("Appwrite service :: updateUserPref :: error", error);
            throw error;
        }
    }

    async sendVerificationEmail(url: string) {
        try {
            // Send email verification
            return await this.account.createVerification(url);
        } catch (error) {
            console.log("Appwrite service :: sendVerificationEmail :: error", error);
            throw error;
        }
    }

    async confirmVerification(userId: string, secret: string) {
        try {
            // Confirm email verification
            return await this.account.updateVerification(userId, secret);
        } catch (error) {
            console.log("Appwrite service :: confirmVerification :: error", error);
            throw error;
        }
    }

    async sendPasswordRecovery(email: string, url: string) {
        try {
            // Send password recovery email
            return await this.account.createRecovery(email, url);
        } catch (error) {
            console.log("Appwrite service :: sendPasswordRecovery :: error", error);
            throw error;
        }
    }

    async confirmPasswordRecovery(userId: string, secret: string, password: string) {
        try {
            // Confirm password recovery with new password
            return await this.account.updateRecovery(userId, secret, password);
        } catch (error) {
            console.log("Appwrite service :: confirmPasswordRecovery :: error", error);
            throw error;
        }
    }

    async listSessions() {
        try {
            // List all active sessions
            return await this.account.listSessions();
        } catch (error) {
            console.log("Appwrite service :: listSessions :: error", error);
            throw error;
        }
    }

    async deleteSession(sessionId: string) {
        try {
            // Delete specific session
            return await this.account.deleteSession(sessionId);
        } catch (error) {
            console.log("Appwrite service :: deleteSession :: error", error);
            throw error;
        }
    }
}

const authService = new AuthService();

export default authService;
