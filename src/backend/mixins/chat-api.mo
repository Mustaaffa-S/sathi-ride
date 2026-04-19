import Types "../types/chat";
import Common "../types/common";
import ChatLib "../lib/chat";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

mixin (
  messages   : List.List<Types.Message>,
  sessions   : Map.Map<Text, Nat>,
  nextMsgId  : [var Nat],
) {
  /// Send a message in a chat session
  public func sendMessage(
    token : Common.SessionToken,
    req   : Types.SendMessageRequest,
  ) : async Common.Result<Types.Message> {
    Runtime.trap("not implemented");
  };

  /// Get all messages between two users
  public query func getConversation(
    token      : Common.SessionToken,
    otherUserId: Types.UserId,
  ) : async [Types.Message] {
    Runtime.trap("not implemented");
  };
};
