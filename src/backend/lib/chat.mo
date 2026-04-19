import Types "../types/chat";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

module {
  /// Create a new chat Message record
  public func newMessage(
    id         : Types.MessageId,
    senderId   : Types.UserId,
    receiverId : Types.UserId,
    text       : Text,
    createdAt  : Types.Timestamp,
  ) : Types.Message {
    Runtime.trap("not implemented");
  };

  /// Retrieve all messages between two users (either direction)
  public func getConversation(
    messages   : List.List<Types.Message>,
    userId1    : Types.UserId,
    userId2    : Types.UserId,
  ) : [Types.Message] {
    Runtime.trap("not implemented");
  };
};
