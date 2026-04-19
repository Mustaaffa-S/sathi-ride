import Types "../types/user";
import Common "../types/common";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

module {
  public type UserInternal = Types.UserInternal;
  public type User         = Types.User;

  /// Convert mutable internal user to shared API type
  public func toPublic(self : UserInternal) : User {
    Runtime.trap("not implemented");
  };

  /// Create a new UserInternal from a register request
  public func new(
    id           : Types.UserId,
    req          : Types.RegisterRequest,
    createdAt    : Types.Timestamp,
  ) : UserInternal {
    Runtime.trap("not implemented");
  };

  /// Verify a password hash against stored hash
  public func verifyPassword(self : UserInternal, passwordHash : Text) : Bool {
    Runtime.trap("not implemented");
  };

  /// Apply update fields to the user in place
  public func applyUpdate(self : UserInternal, req : Types.UpdateProfileRequest) {
    Runtime.trap("not implemented");
  };

  /// Find a user by email in a list
  public func findByEmail(users : List.List<UserInternal>, email : Text) : ?UserInternal {
    Runtime.trap("not implemented");
  };

  /// Find a user by ID in a list
  public func findById(users : List.List<UserInternal>, id : Types.UserId) : ?UserInternal {
    Runtime.trap("not implemented");
  };
};
