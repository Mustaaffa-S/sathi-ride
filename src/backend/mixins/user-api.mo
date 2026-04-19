import Types "../types/user";
import Common "../types/common";
import UserLib "../lib/user";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

mixin (
  users      : List.List<Types.UserInternal>,
  nextUserId : [var Nat],
  sessions   : Map.Map<Text, Nat>,
) {
  /// Register a new user; returns error if email already taken
  public func register(req : Types.RegisterRequest) : async Common.Result<Types.User> {
    Runtime.trap("not implemented");
  };

  /// Login with email + password hash; returns session token and user
  public func login(req : Types.LoginRequest) : async Common.Result<Types.LoginResponse> {
    Runtime.trap("not implemented");
  };

  /// Logout / invalidate session token
  public func logout(token : Common.SessionToken) : async () {
    Runtime.trap("not implemented");
  };

  /// Get user by ID
  public query func getUserById(id : Types.UserId) : async ?Types.User {
    Runtime.trap("not implemented");
  };

  /// Get user by email
  public query func getUserByEmail(email : Text) : async ?Types.User {
    Runtime.trap("not implemented");
  };

  /// Update profile fields
  public func updateProfile(
    token : Common.SessionToken,
    req   : Types.UpdateProfileRequest,
  ) : async Common.Result<Types.User> {
    Runtime.trap("not implemented");
  };

  /// Delete account — requires password confirmation
  public func deleteAccount(
    token        : Common.SessionToken,
    passwordHash : Text,
  ) : async Common.Result<Bool> {
    Runtime.trap("not implemented");
  };

  /// Deactivate account
  public func deactivateAccount(token : Common.SessionToken) : async Common.Result<Bool> {
    Runtime.trap("not implemented");
  };
};
