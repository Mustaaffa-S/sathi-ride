import Types "../types/ride";
import UserTypes "../types/user";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

module {
  /// Create a new RideSearch record, computing distance and cost
  public func newRideSearch(
    id          : Types.RideId,
    userId      : Types.UserId,
    startLoc    : Text,
    destination : Text,
    createdAt   : Types.Timestamp,
  ) : Types.RideSearch {
    Runtime.trap("not implemented");
  };

  /// Generate 6-8 stranger profiles for a ride search
  public func generateStrangers(
    users       : List.List<UserTypes.UserInternal>,
    requesterId : Types.UserId,
    rideId      : Types.RideId,
    count       : Nat,
  ) : [Types.StrangerProfile] {
    Runtime.trap("not implemented");
  };

  /// Compute estimated distance in km between two location strings (deterministic mock)
  public func computeDistance(startLoc : Text, destination : Text) : Float {
    Runtime.trap("not implemented");
  };

  /// Compute estimated ride cost from distance
  public func computeCost(distanceKm : Float) : Float {
    Runtime.trap("not implemented");
  };

  /// Create a new Match record
  public func newMatch(
    id        : Types.MatchId,
    userId1   : Types.UserId,
    userId2   : Types.UserId,
    rideId    : Types.RideId,
    createdAt : Types.Timestamp,
  ) : Types.Match {
    Runtime.trap("not implemented");
  };

  /// List all matches for a given user
  public func matchesForUser(
    matches : List.List<Types.Match>,
    userId  : Types.UserId,
  ) : [Types.Match] {
    Runtime.trap("not implemented");
  };
};
