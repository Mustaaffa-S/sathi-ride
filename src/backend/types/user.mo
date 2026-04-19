import Common "common";

module {
  public type UserId    = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type Gender    = Common.Gender;

  // Internal (mutable) representation stored in canister state
  public type UserInternal = {
    id              : UserId;
    var firstName   : Text;
    var gender      : Gender;
    var email       : Text;
    var passwordHash: Text;
    var avatarUrl   : Text;
    var isActive    : Bool;
    createdAt       : Timestamp;
  };

  // Shared (immutable) API boundary type
  public type User = {
    id         : UserId;
    firstName  : Text;
    gender     : Gender;
    email      : Text;
    avatarUrl  : Text;
    isActive   : Bool;
    createdAt  : Timestamp;
  };

  public type RegisterRequest = {
    firstName   : Text;
    gender      : Gender;
    email       : Text;
    passwordHash: Text;
    avatarUrl   : Text;
  };

  public type UpdateProfileRequest = {
    firstName : ?Text;
    gender    : ?Gender;
    email     : ?Text;
    avatarUrl : ?Text;
  };

  public type LoginRequest = {
    email       : Text;
    passwordHash: Text;
  };

  public type LoginResponse = {
    token : Text;
    user  : User;
  };
};
