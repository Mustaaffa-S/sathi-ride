import Common "common";

module {
  public type UserId    = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type Gender    = Common.Gender;

  public type RideId = Nat;

  public type RideSearch = {
    id          : RideId;
    userId      : UserId;
    startLoc    : Text;
    destination : Text;
    distanceKm  : Float;
    estimatedCost: Float;
    createdAt   : Timestamp;
  };

  public type StrangerProfile = {
    id       : UserId;
    name     : Text;
    gender   : Gender;
    avatarUrl: Text;
    tag      : Text;
  };

  public type MatchId = Nat;

  public type Match = {
    id        : MatchId;
    userId1   : UserId;
    userId2   : UserId;
    rideId    : RideId;
    createdAt : Timestamp;
  };

  public type RideSearchRequest = {
    userId      : UserId;
    startLoc    : Text;
    destination : Text;
  };

  public type RideSearchResponse = {
    ride      : RideSearch;
    strangers : [StrangerProfile];
  };
};
