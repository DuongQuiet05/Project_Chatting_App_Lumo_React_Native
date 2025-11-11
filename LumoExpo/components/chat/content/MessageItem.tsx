// import React from 'react';
// import { View, Text, Pressable, TouchableOpacity } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';

// import { formatTime } from './utils';
// import { COLORS } from './styles';

// interface MessageItemProps {
//   item: Message;
//   index: number;
//   messages: Message[];
//   onPress: (event: any) => void;
//   onLongPress: (event: any) => void;
// }

// const MessageItem: React.FC<MessageItemProps> = ({ item, index, messages, onPress, onLongPress }) => {
//   const isMe = item.sender === "me";
//   const previousMessage = index < messages.length - 1 ? messages[index + 1] : null;
//   const showDateSeparator = shouldShowDateSeparator(item, previousMessage);
//   const nextMessage = index > 0 ? messages[index - 1] : null;
//   const isLastInGroup = !nextMessage || nextMessage.sender !== item.sender || (nextMessage.timestamp.getTime() - item.timestamp.getTime()) / 1000 > 300;

//   return (
//     <>
//       {showDateSeparator && renderDateSeparator(item.timestamp)}

//       <View style={[styles.messageRow, isMe ? styles.myMessageRow : styles.otherMessageRow]}>
//         {/* Avatar */}
//         {!isMe && <Avatar senderAvatar={item.senderAvatar} isLastInGroup={isLastInGroup} />}

//         {/* Message */}
//         <View style={styles.messageBubbleContainer}>
//           <Pressable onPress={onPress} onLongPress={onLongPress} delayLongPress={300}>
//             <View style={[styles.messageBubble, isMe ? styles.myMessageBubble : styles.otherMessageBubble, !isLastInGroup && styles.messageBubbleGrouped]}>
//               <Text style={[styles.messageText, isMe ? styles.myMessageText : styles.otherMessageText]}>
//                 {item.text}
//               </Text>
//               <View style={styles.messageFooter}>
//                 <Text style={[styles.timestamp, isMe && styles.timestampOnPrimary]}>
//                   {formatTime(item.timestamp)}
//                 </Text>
//                 {isMe && renderStatusIcon(item.status)}
//               </View>
//             </View>
//           </Pressable>
//           {item.reaction && <ReactionBadge item={item} />}
//         </View>
//       </View>
//     </>
//   );
// };

// export default MessageItem;
