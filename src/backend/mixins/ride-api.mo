import Types "../types/ride";
import UserTypes "../types/user";
import Common "../types/common";
import RideLib "../lib/ride";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

mixin (
  users       : List.List<UserTypes.UserInternal>,
  rides       : List.List<Types.RideSearch>,
  matches     : List.List<Types.Match>,
  sessions    : Map.Map<Text, Nat>,
  nextRideId  : [var Nat],
  nextMatchId : [var Nat],
) {
  /// Submit a ride search; returns ride details + stranger profiles
  public func searchRide(
    token : Common.SessionToken,
    req   : Types.RideSearchRequest,
  ) : async Common.Result<Types.RideSearchResponse> {
    Runtime.trap("not implemented");
  };

  /// Get ride search by ID
  public query func getRide(id : Types.RideId) : async ?Types.RideSearch {
    Runtime.trap("not implemented");
  };

  /// Connect with a stranger — creates a match
  public func connectStranger(
    token    : Common.SessionToken,
    strangerId : Types.UserId,
    rideId   : Types.RideId,
  ) : async Common.Result<Types.Match> {
    Runtime.trap("not implemented");
  };

  /// List all matches for the authenticated user
  public query func listMatches(token : Common.SessionToken) : async [Types.Match] {
    Runtime.trap("not implemented");
  };
};
