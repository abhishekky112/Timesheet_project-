// import { useState, useRef, useEffect, useCallback } from 'react';
// import {
//   ChevronLeft,
//   Paperclip,
//   Camera,
//   Send,
//   CheckCheck,
//   Check,
//   CornerUpLeft,
//   Copy,
//   Edit2,
//   Pin,
//   Trash2,
//   X,
//   Forward,
//   Info,
// } from 'lucide-react';
// import ImagePreviewModal from '../Imagepreviewmodal';

// // Initial sample chat comments
// const INITIAL_COMMENTS = [
//   {
//     id: 1,
//     sender: 'user',
//     text: 'Uploading the Dashboard photo now for your review.',
//     time: '10:30 AM',
//     status: 'read',
//     isPinned: false,
//   },
//   {
//     id: 2,
//     sender: 'user',
//     image: '/icons/stat.png',
//     fileName: 'panel_view_01.jpg',
//     fileSize: '2.4 MB',
//     time: '10:32 AM',
//     status: 'delivered',
//     isPinned: false,
//   },
//   {
//     id: 3,
//     sender: 'other',
//     name: 'Rahul Sharma',
//     avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
//     text: 'Layout looks clean. The KPI grid alignment is solid, but please increase the chart axis font size for smaller viewports before merging.',
//     time: '10:25 AM',
//     isPinned: false,
//   },
//   {
//     id: 4,
//     sender: 'user',
//     text: 'Understood. Font size updated to 14px. Pushing the fix to staging now.',
//     time: '10:30 AM',
//     status: 'read',
//     isPinned: false,
//   },
//   {
//     id: 5,
//     sender: 'other',
//     name: 'Amit Patil',
//     avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
//     text: 'Received. I will begin testing the API data bindings on staging.',
//     time: '10:27 AM',
//     isPinned: false,
//   },
// ];

// const LONG_PRESS_MS = 500;

// export default function CommentModal({ onClose, taskTitle }) {
//   const [comments, setComments] = useState(INITIAL_COMMENTS);
//   const [messageText, setMessageText] = useState('');
//   const [previewImage, setPreviewImage] = useState(null);
//   const [selectedIds, setSelectedIds] = useState(new Set()); // multi-select set
//   const [editingCommentId, setEditingCommentId] = useState(null);
//   const [replyToComment, setReplyToComment] = useState(null);
//   const [copyToast, setCopyToast] = useState(false);
//   const [pinnedIndex, setPinnedIndex] = useState(0);

//   const fileInputRef = useRef(null);
//   const cameraInputRef = useRef(null);
//   const messagesEndRef = useRef(null);
//   const textInputRef = useRef(null);
//   const msgRefs = useRef({});
//   const longPressTimer = useRef(null);

//   const selectionActive = selectedIds.size > 0;

//   // ── Scroll ──────────────────────────────────────────────────────────────
//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [comments.length]);

//   // ── Long-press handlers ──────────────────────────────────────────────────
//   const startLongPress = useCallback((comment) => {
//     longPressTimer.current = setTimeout(() => {
//       setSelectedIds((prev) => {
//         const next = new Set(prev);
//         next.add(comment.id);
//         return next;
//       });
//       if (navigator.vibrate) navigator.vibrate(50);
//     }, LONG_PRESS_MS);
//   }, []);

//   const cancelLongPress = useCallback(() => {
//     if (longPressTimer.current) {
//       clearTimeout(longPressTimer.current);
//       longPressTimer.current = null;
//     }
//   }, []);

//   const dismissSelection = () => setSelectedIds(new Set());

//   // Tap while selection active → toggle that message
//   const toggleSelect = (id) => {
//     setSelectedIds((prev) => {
//       const next = new Set(prev);
//       if (next.has(id)) next.delete(id);
//       else next.add(id);
//       if (next.size === 0) return new Set(); // deactivate if none left
//       return next;
//     });
//   };

//   // ── Message send / edit ──────────────────────────────────────────────────
//   const handleSendMessage = () => {
//     if (!messageText.trim()) return;

//     if (editingCommentId) {
//       setComments((prev) =>
//         prev.map((c) =>
//           c.id === editingCommentId ? { ...c, text: messageText.trim(), isEdited: true } : c
//         )
//       );
//       setEditingCommentId(null);
//     } else {
//     const newMsg = {
//       id: Date.now(),
//       sender: 'user',
//       text: messageText.trim(),
//       time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
//       status: 'delivered',
//         isPinned: false,
//         replyTo: replyToComment
//           ? {
//               name: replyToComment.sender === 'user' ? 'You' : replyToComment.name,
//               text: replyToComment.text || replyToComment.fileName || 'Photo',
//             }
//           : null,
//     };
//     setComments((prev) => [...prev, newMsg]);
//       setReplyToComment(null);
//     }
//     setMessageText('');
//   };

//   const handleFileUpload = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const imageUrl = URL.createObjectURL(file);
//     const sizeInMb = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
//     const newMsg = {
//       id: Date.now(),
//       sender: 'user',
//       image: imageUrl,
//       fileName: file.name,
//       fileSize: sizeInMb,
//       time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
//       status: 'delivered',
//       isPinned: false,
//       replyTo: replyToComment
//         ? {
//             name: replyToComment.sender === 'user' ? 'You' : replyToComment.name,
//             text: replyToComment.text || replyToComment.fileName || 'Photo',
//           }
//         : null,
//     };
//     setComments((prev) => [...prev, newMsg]);
//     setReplyToComment(null);
//     e.target.value = '';
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       handleSendMessage();
//     }
//   };

//   // ── Action handlers ───────────────────────────────────────────────────────
//   // Helpers – derive selected comment objects from IDs
//   const getSelectedComments = () => comments.filter((c) => selectedIds.has(c.id));
//   const getSingleSelected = () => {
//     if (selectedIds.size !== 1) return null;
//     return comments.find((c) => selectedIds.has(c.id)) || null;
//   };

//   const handleReply = () => {
//     const single = getSingleSelected();
//     if (!single) return;
//     setReplyToComment(single);
//     dismissSelection();
//     setTimeout(() => textInputRef.current?.focus(), 50);
//   };

//   // Robust clipboard copy — works in HTTP / dev (no secure-context required)
//   const copyToClipboard = (text) => {
//     if (!text) return false;
//     // Modern Clipboard API (HTTPS / localhost)
//     if (navigator.clipboard && window.isSecureContext) {
//       navigator.clipboard.writeText(text).catch(() => legacyCopy(text));
//       return true;
//     }
//     return legacyCopy(text);
//   };

//   const legacyCopy = (text) => {
//     try {
//       const ta = document.createElement('textarea');
//       ta.value = text;
//       ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
//       document.body.appendChild(ta);
//       ta.focus();
//       ta.select();
//       const ok = document.execCommand('copy');
//       document.body.removeChild(ta);
//       return ok;
//     } catch {
//       return false;
//     }
//   };

//   const handleCopy = () => {
//     // Build text from all selected messages (single or multi)
//     const selected = getSelectedComments();
//     const textToCopy = selected
//       .map((c) => c.text || c.fileName || '')
//       .filter(Boolean)
//       .join('\n');

//     if (textToCopy) {
//       copyToClipboard(textToCopy);
//       setCopyToast(true);
//       setTimeout(() => setCopyToast(false), 2000);
//     }
//     dismissSelection();
//   };

//   const handleEdit = () => {
//     const single = getSingleSelected();
//     if (!single) return;
//     setEditingCommentId(single.id);
//     setMessageText(single.text || '');
//     dismissSelection();
//     setTimeout(() => textInputRef.current?.focus(), 50);
//   };

//   // Pin: toggle for all selected
//   const handlePinSelected = () => {
//     setComments((prev) => {
//       const updated = prev.map((c) =>
//         selectedIds.has(c.id) ? { ...c, isPinned: !c.isPinned } : c
//       );
//       const newPinned = updated.filter((c) => c.isPinned);
//       if (pinnedIndex >= newPinned.length) setPinnedIndex(Math.max(0, newPinned.length - 1));
//       return updated;
//     });
//     dismissSelection();
//   };

//   // Pin from banner unpin button (single)
//   const handlePinSingle = (commentId) => {
//     setComments((prev) => {
//       const updated = prev.map((c) => (c.id === commentId ? { ...c, isPinned: !c.isPinned } : c));
//       const newPinned = updated.filter((c) => c.isPinned);
//       if (pinnedIndex >= newPinned.length) setPinnedIndex(Math.max(0, newPinned.length - 1));
//       return updated;
//     });
//   };

//   // Delete: remove all selected
//   const handleDeleteSelected = () => {
//     setComments((prev) => prev.filter((c) => !selectedIds.has(c.id)));
//     if (selectedIds.has(editingCommentId)) {
//       setEditingCommentId(null);
//       setMessageText('');
//     }
//     dismissSelection();
//   };

//   const cancelEdit = () => { setEditingCommentId(null); setMessageText(''); };
//   const cancelReply = () => setReplyToComment(null);

//   // ── Pinned banner ────────────────────────────────────────────────────────
//   const pinnedComments = comments.filter((c) => c.isPinned);

//   const handlePinnedBannerClick = () => {
//     if (pinnedComments.length === 0) return;
//     const nextIndex = (pinnedIndex + 1) % pinnedComments.length;
//     setPinnedIndex(nextIndex);
//     const el = msgRefs.current[pinnedComments[nextIndex].id];
//     if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
//   };

//   const handleUnpinFromBanner = (e) => {
//     e.stopPropagation();
//     if (pinnedComments.length === 0) return;
//     handlePinSingle(pinnedComments[pinnedIndex % pinnedComments.length].id);
//   };

//   // ── Shared long-press & tap event props factory ───────────────────────────
//   const longPressProps = (comment) => ({
//     onMouseDown: () => startLongPress(comment),
//     onMouseUp: cancelLongPress,
//     onMouseLeave: cancelLongPress,
//     onTouchStart: (e) => { e.preventDefault(); startLongPress(comment); },
//     onTouchEnd: cancelLongPress,
//     onTouchMove: cancelLongPress,
//     onContextMenu: (e) => { e.preventDefault(); setSelectedIds((prev) => { const n = new Set(prev); n.add(comment.id); return n; }); },
//     // While selection is active, a normal click toggles this message
//     onClick: selectionActive ? (e) => { e.stopPropagation(); toggleSelect(comment.id); } : undefined,
//   });

//   const isSelected = (id) => selectedIds.has(id);

//   // Derived flags for toolbar button visibility
//   const single = getSingleSelected();
//   const multiSelect = selectedIds.size > 1;
//   const canReply  = selectedIds.size === 1;
//   const canCopy   = selectedIds.size === 1
//     ? !!(single?.text || single?.fileName)
//     : getSelectedComments().some((c) => c.text || c.fileName); // multi: at least one has text
//   const canEdit   = selectedIds.size === 1 && single?.sender === 'user' && !!single?.text;
//   const allPinned = getSelectedComments().every((c) => c.isPinned);

//   return (
//     <div style={styles.overlay}>
//       <div style={styles.container}>

//         {/* ── Header: normal OR selection mode ── */}
//         {selectionActive ? (
//           <header style={styles.selectionHeader}>
//             {/* Back / deselect */}
//             <button style={styles.selHeaderBtn} onClick={dismissSelection} aria-label="Cancel selection">
//               <ChevronLeft size={22} color="#FFFFFF" />
//             </button>

//             {/* Count */}
//             <span style={styles.selHeaderCount}>{selectedIds.size}</span>

//             {/* Action icons row */}
//             <div style={styles.selHeaderActions}>
//               {/* When exactly 1 selected: show all relevant actions */}
//               {!multiSelect && (
//                 <>
//                   {canReply && (
//                     <button style={styles.selHeaderBtn} onClick={handleReply} aria-label="Reply" title="Reply">
//                       <CornerUpLeft size={20} color="#FFFFFF" />
//                     </button>
//                   )}

//                   <button
//                     style={styles.selHeaderBtn}
//                     onClick={handlePinSelected}
//                     aria-label={allPinned ? 'Unpin' : 'Pin'}
//                     title={allPinned ? 'Unpin' : 'Pin'}
//                   >
//                     <Pin size={20} color={allPinned ? '#FCD34D' : '#FFFFFF'} fill={allPinned ? '#FCD34D' : 'none'} />
//                   </button>

//                   {canCopy && (
//                     <button style={styles.selHeaderBtn} onClick={handleCopy} aria-label="Copy" title="Copy">
//                       <Copy size={20} color="#FFFFFF" />
//                     </button>
//                   )}

//                   {canEdit && (
//                     <button style={styles.selHeaderBtn} onClick={handleEdit} aria-label="Edit" title="Edit">
//                       <Edit2 size={20} color="#FFFFFF" />
//                     </button>
//                   )}

//                   <button style={styles.selHeaderBtn} onClick={handleDeleteSelected} aria-label="Delete" title="Delete">
//                     <Trash2 size={20} color="#FFFFFF" />
//                   </button>

//                   <button style={styles.selHeaderBtn} onClick={dismissSelection} aria-label="Forward" title="Forward">
//                     <Forward size={20} color="#FFFFFF" />
//                   </button>
//                 </>
//               )}

//               {/* When 2+ selected: only Copy and Delete */}
//               {multiSelect && (
//                 <>
//                   {canCopy && (
//                     <button style={styles.selHeaderBtn} onClick={handleCopy} aria-label="Copy" title="Copy">
//                       <Copy size={20} color="#FFFFFF" />
//                     </button>
//                   )}

//                   <button style={styles.selHeaderBtn} onClick={handleDeleteSelected} aria-label="Delete" title="Delete">
//                     <Trash2 size={20} color="#FFFFFF" />
//                   </button>
//                 </>
//               )}
//             </div>
//           </header>
//         ) : (
//         <header style={styles.header}>
//           <button style={styles.backBtn} onClick={onClose} aria-label="Go back">
//             <ChevronLeft size={22} color="#1E1B4B" />
//           </button>
//           <h1 style={styles.headerTitle}>Comments</h1>
//           <div style={{ width: 36 }} />
//         </header>
//         )}

//         {/* Copy toast */}
//         {copyToast && <div style={styles.toast}>Copied to clipboard</div>}

//         {/* Pinned Messages Banner */}
//         {pinnedComments.length > 0 && (() => {
//           const shown = pinnedComments[pinnedIndex % pinnedComments.length];
//           const isImage = !!shown.image;
//           return (
//             <div style={styles.pinnedBanner} onClick={handlePinnedBannerClick} role="button" tabIndex={0}>
//               <div style={styles.pinnedProgressLines}>
//                 {pinnedComments.map((_, i) => (
//                   <div key={i} style={{ ...styles.pinnedProgressLine, background: i === (pinnedIndex % pinnedComments.length) ? '#040767' : '#C7D2FE' }} />
//                 ))}
//               </div>
//               <div style={styles.pinnedIconWrap}>
//                 <Pin size={16} color="#040767" fill="#040767" />
//               </div>
//               <div style={styles.pinnedContent}>
//                 <span style={styles.pinnedLabel}>Pinned Message</span>
//                 <div style={styles.pinnedPreviewRow}>
//                   {isImage && <img src={shown.image} alt="pinned" style={styles.pinnedThumb} />}
//                   <span style={styles.pinnedPreviewText}>
//                     {isImage ? `📷 ${shown.fileName || 'Photo'}` : shown.text}
//                   </span>
//                 </div>
//               </div>
//               <button style={styles.pinnedCloseBtn} onClick={handleUnpinFromBanner} aria-label="Unpin" type="button">
//                 <X size={16} color="#64748B" />
//               </button>
//             </div>
//           );
//         })()}

//         {/* Chat backdrop when selection active */}
//         {selectionActive && (
//           <div style={styles.selectionBackdrop} onClick={dismissSelection} />
//         )}

//         {/* Chat Body */}
//         <div style={styles.chatBody}>
//           {comments.map((item) => {
//             const selected = isSelected(item.id);
//             const lp = longPressProps(item);

//             if (item.sender === 'user') {
//               return (
//                 <div
//                   key={item.id}
//                   ref={(el) => { msgRefs.current[item.id] = el; }}
//                   style={{
//                     ...styles.userMsgWrapper,
//                     ...(selected ? styles.selectedMsgWrapper : {}),
//                   }}
//                   {...lp}
//                 >
//                   {/* Checkmark overlay for selection */}
//                   {selectionActive && (
//                     <div style={styles.checkWrapperRight}>
//                       <div style={{ ...styles.checkCircle, ...(selected ? styles.checkCircleActive : {}) }}>
//                         {selected && <span style={styles.checkTick}>✓</span>}
//                       </div>
//                     </div>
//                   )}

//                   {item.isPinned && (
//                     <div style={styles.pinnedBadge}>
//                       <Pin size={11} color="#93C5FD" /> Pinned
//                     </div>
//                   )}

//                   {item.replyTo && (
//                     <div style={styles.replySnippetInMsg}>
//                       <div style={styles.replySnippetName}>{item.replyTo.name}</div>
//                       <div style={styles.replySnippetText}>{item.replyTo.text}</div>
//                     </div>
//                   )}

//                   {item.text && (
//                     <div style={{ ...styles.userTextBubble, ...(selected ? styles.selectedBubble : {}) }}>
//                       {item.text}
//                     </div>
//                   )}

//                   {item.image && (
//                     <div
//                       style={{ ...styles.userCardBubble, ...(selected ? styles.selectedBubble : {}) }}
//                       onClick={!selectionActive ? () => setPreviewImage(item.image) : undefined}
//                     >
//                       <div style={styles.imageContainer}>
//                         <img src={item.image} alt={item.fileName} style={styles.cardImage} />
//                       </div>
//                       <div style={styles.cardFooter}>
//                         <span style={styles.fileName}>{item.fileName}</span>
//                         <span style={styles.fileSize}>{item.fileSize}</span>
//                       </div>
//                     </div>
//                   )}

//                   <div style={styles.timeAndStatus}>
//                     {item.isEdited && <span style={styles.editedLabel}>Edited • </span>}
//                     <span>{item.time}</span>
//                     {item.status === 'read'
//                       ? <CheckCheck size={14} color="#153B8F" strokeWidth={2.5} />
//                       : <Check size={14} color="#64748B" strokeWidth={2.5} />
//                     }
//                   </div>
//                 </div>
//               );
//             }

//             // Other sender
//             return (
//               <div
//                 key={item.id}
//                 ref={(el) => { msgRefs.current[item.id] = el; }}
//                 style={{
//                   ...styles.otherMsgGroup,
//                   ...(selected ? styles.selectedMsgWrapper : {}),
//                 }}
//                 {...lp}
//               >
//                 {/* Checkmark overlay for selection */}
//                 {selectionActive && (
//                   <div style={styles.checkWrapperLeft}>
//                     <div style={{ ...styles.checkCircle, ...(selected ? styles.checkCircleActive : {}) }}>
//                       {selected && <span style={styles.checkTick}>✓</span>}
//                     </div>
//                   </div>
//                 )}

//                 <div style={styles.otherSenderName}>
//                   {item.name}
//                   {item.isPinned && (
//                     <span style={styles.otherPinnedTag}>
//                       <Pin size={11} color="#64748B" /> Pinned
//                     </span>
//                   )}
//                 </div>
//                 <div style={styles.otherRow}>
//                   <img src={item.avatar} alt={item.name} style={styles.avatar} />
//                   <div style={{ ...styles.otherBubble, ...(selected ? styles.selectedOtherBubble : {}) }}>
//                     {item.text}
//                   </div>
//                 </div>
//                 <div style={styles.otherTime}>{item.time}</div>
//               </div>
//             );
//           })}
//           <div ref={messagesEndRef} />
//         </div>

//         {/* Reply context banner */}
//         {replyToComment && (
//           <div style={styles.contextBanner}>
//             <div style={styles.contextInfo}>
//               <div style={styles.contextTitle}>
//                 Replying to {replyToComment.sender === 'user' ? 'yourself' : replyToComment.name}
//               </div>
//               <div style={styles.contextSubtitle}>
//                 {replyToComment.text || replyToComment.fileName || 'Photo'}
//               </div>
//             </div>
//             <button style={styles.cancelContextBtn} onClick={cancelReply} type="button">
//               <X size={16} color="#64748B" />
//             </button>
//           </div>
//         )}

//         {/* Edit context banner */}
//         {editingCommentId && (
//           <div style={{ ...styles.contextBanner, borderLeftColor: '#EAB308' }}>
//             <div style={styles.contextInfo}>
//               <div style={styles.contextTitle}>Editing Message</div>
//               <div style={styles.contextSubtitle}>Press send to update</div>
//             </div>
//             <button style={styles.cancelContextBtn} onClick={cancelEdit} type="button">
//               <X size={16} color="#64748B" />
//             </button>
//           </div>
//         )}

//         {/* Input bar — hidden while selection is active */}
//         {!selectionActive && (
//         <div style={styles.inputArea}>
//           <div style={styles.inputPill}>
//               <button style={styles.iconBtn} onClick={() => fileInputRef.current?.click()} aria-label="Attach file" type="button">
//               <Paperclip size={20} color="#64748B" />
//             </button>
//               <button style={styles.iconBtn} onClick={() => cameraInputRef.current?.click()} aria-label="Take picture" type="button">
//               <Camera size={20} color="#64748B" />
//             </button>
//               <input type="file" ref={fileInputRef} onChange={handleFileUpload} style={{ display: 'none' }} accept="image/*,.pdf,.doc,.docx" />
//               <input type="file" ref={cameraInputRef} onChange={handleFileUpload} style={{ display: 'none' }} accept="image/*" capture="environment" />
//             <input
//               type="text"
//                 ref={textInputRef}
//                 placeholder={editingCommentId ? 'Edit message...' : 'Type a message...'}
//               value={messageText}
//               onChange={(e) => setMessageText(e.target.value)}
//               onKeyDown={handleKeyDown}
//               style={styles.textInput}
//             />
//             <button
//                 style={{ ...styles.sendBtn, opacity: messageText.trim() ? 1 : 0.85 }}
//               onClick={handleSendMessage}
//                 aria-label={editingCommentId ? 'Save edit' : 'Send message'}
//               type="button"
//             >
//               <Send size={16} color="#FFFFFF" style={{ marginLeft: 2 }} />
//             </button>
//           </div>
//         </div>
//         )}
//       </div>

//       {previewImage && (
//         <ImagePreviewModal src={previewImage} alt="Preview" onClose={() => setPreviewImage(null)} />
//       )}
//     </div>
//   );
// }

// /* ─── Styles ──────────────────────────────────────────────────────────────── */
// const styles = {
//   overlay: {
//     position: 'fixed',
//     inset: 0,
//     zIndex: 1200,
//     background: '#FAF9FF',
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'stretch',
//     paddingBottom: 'env(safe-area-inset-bottom)',
//     boxSizing: 'border-box',
//   },
//   container: {
//     width: '100%',
//     maxWidth: '430px',
//     minHeight: '100dvh',
//     maxHeight: '100dvh',
//     display: 'flex',
//     flexDirection: 'column',
//     background: '#FAF9FF',
//     position: 'relative',
//     boxShadow: '0 0 20px rgba(0,0,0,0.08)',
//     overflow: 'hidden',
//     boxSizing: 'border-box',
//   },

//   // ── Normal header ──────────────────────────────────────────────────────
//   header: {
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     padding: '16px 20px 14px',
//     background: '#FAF9FF',
//     borderBottom: '1px solid #F1F0FB',
//     zIndex: 20,
//   },
//   backBtn: {
//     width: 36,
//     height: 36,
//     borderRadius: '50%',
//     border: '1px solid #E2E8F0',
//     background: '#FFFFFF',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     cursor: 'pointer',
//   },
//   headerTitle: {
//     fontSize: 20,
//     fontWeight: 700,
//     color: '#1E1B4B',
//     margin: 0,
//     fontFamily: 'system-ui, -apple-system, sans-serif',
//   },

//   // ── Selection / action header ──────────────────────────────────────────
//   selectionHeader: {
//     display: 'flex',
//     alignItems: 'center',
//     padding: '10px 8px',
//     background: '#040767',
//     zIndex: 20,
//     gap: 4,
//     minHeight: 56,
//   },
//   selHeaderBtn: {
//     background: 'transparent',
//     border: 'none',
//     width: 40,
//     height: 40,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     cursor: 'pointer',
//     borderRadius: '50%',
//     flexShrink: 0,
//   },
//   selHeaderCount: {
//     fontSize: 18,
//     fontWeight: 700,
//     color: '#FFFFFF',
//     flex: 1,
//     paddingLeft: 4,
//   },
//   selHeaderActions: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: 0,
//   },

//   // ── Toast ──────────────────────────────────────────────────────────────
//   toast: {
//     position: 'absolute',
//     top: 70,
//     left: '50%',
//     transform: 'translateX(-50%)',
//     background: '#1E293B',
//     color: '#FFFFFF',
//     padding: '8px 16px',
//     borderRadius: 20,
//     fontSize: 12,
//     fontWeight: 500,
//     zIndex: 100,
//     boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
//     whiteSpace: 'nowrap',
//   },

//   // ── Pinned banner ──────────────────────────────────────────────────────
//   pinnedBanner: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: 10,
//     padding: '8px 12px 8px 16px',
//     background: '#FFFFFF',
//     borderBottom: '1.5px solid #E0E7FF',
//     cursor: 'pointer',
//     position: 'relative',
//     userSelect: 'none',
//     minHeight: 52,
//     zIndex: 15,
//   },
//   pinnedProgressLines: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     display: 'flex',
//     gap: 3,
//     padding: '0 16px',
//   },
//   pinnedProgressLine: {
//     flex: 1,
//     height: 3,
//     borderRadius: 2,
//     transition: 'background 0.2s ease',
//   },
//   pinnedIconWrap: {
//     flexShrink: 0,
//     width: 32,
//     height: 32,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 3,
//   },
//   pinnedContent: {
//     flex: 1,
//     display: 'flex',
//     flexDirection: 'column',
//     gap: 2,
//     overflow: 'hidden',
//     marginTop: 3,
//   },
//   pinnedLabel: {
//     fontSize: 11,
//     fontWeight: 700,
//     color: '#040767',
//     letterSpacing: 0.3,
//   },
//   pinnedPreviewRow: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: 6,
//     overflow: 'hidden',
//   },
//   pinnedThumb: {
//     width: 32,
//     height: 32,
//     borderRadius: 4,
//     objectFit: 'cover',
//     flexShrink: 0,
//     border: '1px solid #E2E8F0',
//   },
//   pinnedPreviewText: {
//     fontSize: 13,
//     color: '#334155',
//     fontWeight: 400,
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     textOverflow: 'ellipsis',
//     maxWidth: '100%',
//   },
//   pinnedCloseBtn: {
//     background: 'transparent',
//     border: 'none',
//     cursor: 'pointer',
//     padding: 6,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     flexShrink: 0,
//     borderRadius: '50%',
//     marginTop: 3,
//   },

//   // ── Selection backdrop ─────────────────────────────────────────────────
//   selectionBackdrop: {
//     position: 'absolute',
//     inset: 0,
//     background: 'rgba(0,0,0,0.35)',
//     zIndex: 10,
//   },

//   // ── Checkmark circle indicators ───────────────────────────────────────
//   checkWrapperRight: {
//     alignSelf: 'flex-end',
//     marginBottom: 4,
//     marginRight: 4,
//   },
//   checkWrapperLeft: {
//     marginBottom: 4,
//     marginLeft: 4,
//   },
//   checkCircle: {
//     width: 22,
//     height: 22,
//     borderRadius: '50%',
//     border: '2px solid #CBD5E1',
//     background: '#FFFFFF',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     transition: 'all 0.15s ease',
//   },
//   checkCircleActive: {
//     background: '#040767',
//     borderColor: '#040767',
//   },
//   checkTick: {
//     color: '#FFFFFF',
//     fontSize: 13,
//     fontWeight: 700,
//     lineHeight: 1,
//   },

//   // ── Chat body ──────────────────────────────────────────────────────────
//   chatBody: {
//     flex: 1,
//     overflowY: 'auto',
//     padding: '16px 16px 24px',
//     display: 'flex',
//     flexDirection: 'column',
//     gap: 16,
//     backgroundImage: `url('/icons/commentbg.png')`,
//     backgroundRepeat: 'repeat',
//     backgroundSize: '240px auto',
//     boxSizing: 'border-box',
//     position: 'relative',
//     zIndex: 11, // above backdrop so bubbles are visible
//   },

//   // ── User messages ──────────────────────────────────────────────────────
//   userMsgWrapper: {
//     alignSelf: 'flex-end',
//     maxWidth: '82%',
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'flex-end',
//     cursor: 'pointer',
//     userSelect: 'none',
//     WebkitUserSelect: 'none',
//     transition: 'transform 0.1s ease',
//   },
//   selectedMsgWrapper: {
//     transform: 'scale(1.02)',
//   },
//   userTextBubble: {
//     background: '#040767',
//     color: '#FFFFFF',
//     padding: '14px 16px',
//     borderRadius: '20px 20px 2px 20px',
//     fontSize: 14,
//     lineHeight: 1.45,
//     fontWeight: 400,
//     boxShadow: '0 2px 8px rgba(4, 7, 103, 0.15)',
//     wordBreak: 'break-word',
//     transition: 'box-shadow 0.15s',
//   },
//   selectedBubble: {
//     boxShadow: '0 0 0 3px #FCD34D, 0 4px 16px rgba(4,7,103,0.3)',
//   },
//   userCardBubble: {
//     background: '#040767',
//     borderRadius: '20px 20px 2px 20px',
//     padding: 6,
//     cursor: 'pointer',
//     boxShadow: '0 2px 10px rgba(4, 7, 103, 0.18)',
//     width: '100%',
//     boxSizing: 'border-box',
//     transition: 'box-shadow 0.15s',
//   },
//   selectedOtherBubble: {
//     boxShadow: '0 0 0 3px #FCD34D, 0 4px 16px rgba(0,0,0,0.15)',
//   },
//   imageContainer: {
//     width: '100%',
//     maxHeight: 190,
//     borderRadius: 16,
//     overflow: 'hidden',
//     background: '#000',
//   },
//   cardImage: {
//     width: '100%',
//     height: '100%',
//     objectFit: 'cover',
//     display: 'block',
//   },
//   cardFooter: {
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     padding: '8px 10px 4px',
//     color: '#FFFFFF',
//   },
//   fileName: {
//     fontSize: 13,
//     fontWeight: 500,
//     opacity: 0.95,
//   },
//   fileSize: {
//     fontSize: 12,
//     opacity: 0.75,
//   },
//   timeAndStatus: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: 4,
//     fontSize: 11,
//     color: '#64748B',
//     marginTop: 4,
//     fontWeight: 500,
//   },
//   editedLabel: {
//     fontStyle: 'italic',
//     color: '#94A3B8',
//   },
//   pinnedBadge: {
//     display: 'inline-flex',
//     alignItems: 'center',
//     gap: 4,
//     fontSize: 10,
//     fontWeight: 600,
//     color: '#93C5FD',
//     marginBottom: 4,
//   },
//   replySnippetInMsg: {
//     background: 'rgba(255,255,255,0.15)',
//     borderLeft: '3px solid #60A5FA',
//     borderRadius: '8px',
//     padding: '6px 10px',
//     marginBottom: 6,
//     maxWidth: '100%',
//   },
//   replySnippetName: {
//     fontSize: 11,
//     fontWeight: 700,
//     color: '#93C5FD',
//   },
//   replySnippetText: {
//     fontSize: 12,
//     color: '#F3F4F6',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     textOverflow: 'ellipsis',
//     maxWidth: 200,
//   },

//   // ── Other messages ─────────────────────────────────────────────────────
//   otherMsgGroup: {
//     alignSelf: 'flex-start',
//     maxWidth: '82%',
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'flex-start',
//     cursor: 'pointer',
//     userSelect: 'none',
//     WebkitUserSelect: 'none',
//     transition: 'transform 0.1s ease',
//   },
//   otherSenderName: {
//     fontSize: 13,
//     fontWeight: 700,
//     color: '#1E1B4B',
//     marginBottom: 6,
//     marginLeft: 40,
//     display: 'flex',
//     alignItems: 'center',
//     gap: 8,
//   },
//   otherPinnedTag: {
//     fontSize: 10,
//     fontWeight: 500,
//     color: '#64748B',
//     display: 'inline-flex',
//     alignItems: 'center',
//     gap: 2,
//   },
//   otherRow: {
//     display: 'flex',
//     alignItems: 'flex-start',
//     gap: 8,
//   },
//   avatar: {
//     width: 32,
//     height: 32,
//     borderRadius: '50%',
//     objectFit: 'cover',
//     marginTop: 4,
//     flexShrink: 0,
//   },
//   otherBubble: {
//     background: '#F1F0FB',
//     color: '#1E1B4B',
//     padding: '14px 16px',
//     borderRadius: '4px 20px 20px 20px',
//     fontSize: 14,
//     lineHeight: 1.45,
//     fontWeight: 400,
//     wordBreak: 'break-word',
//     transition: 'box-shadow 0.15s',
//   },
//   otherTime: {
//     fontSize: 11,
//     color: '#64748B',
//     marginTop: 4,
//     marginLeft: 40,
//     fontWeight: 500,
//   },

//   // ── Context banners ────────────────────────────────────────────────────
//   contextBanner: {
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     background: '#F8FAFC',
//     borderLeft: '4px solid #040767',
//     padding: '8px 16px',
//     margin: '0 16px',
//     borderRadius: '6px',
//     boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
//   },
//   contextInfo: {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: 2,
//     overflow: 'hidden',
//   },
//   contextTitle: {
//     fontSize: 12,
//     fontWeight: 700,
//     color: '#040767',
//   },
//   contextSubtitle: {
//     fontSize: 12,
//     color: '#64748B',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     textOverflow: 'ellipsis',
//     maxWidth: 280,
//   },
//   cancelContextBtn: {
//     background: 'transparent',
//     border: 'none',
//     cursor: 'pointer',
//     padding: 4,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   // ── Input bar ──────────────────────────────────────────────────────────
//   inputArea: {
//     padding: '12px 16px calc(12px + env(safe-area-inset-bottom))',
//     background: '#FAF9FF',
//     position: 'sticky',
//     bottom: 0,
//     zIndex: 20,
//   },
//   inputPill: {
//     display: 'flex',
//     alignItems: 'center',
//     background: '#F1F0FB',
//     borderRadius: 30,
//     padding: '6px 10px 6px 14px',
//     gap: 8,
//     minHeight: 48,
//     boxSizing: 'border-box',
//   },
//   iconBtn: {
//     background: 'transparent',
//     border: 'none',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 4,
//     cursor: 'pointer',
//   },
//   textInput: {
//     flex: 1,
//     border: 'none',
//     background: 'transparent',
//     outline: 'none',
//     fontSize: 14,
//     color: '#1E1B4B',
//     minWidth: 0,
//   },
//   sendBtn: {
//     width: 38,
//     height: 38,
//     borderRadius: '50%',
//     background: '#040767',
//     border: 'none',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     cursor: 'pointer',
//     flexShrink: 0,
//   },
// };





























import { useState, useRef, useEffect, useCallback } from 'react';
import {
  ChevronLeft,
  Paperclip,
  Camera,
  Send,
  CheckCheck,
  Check,
  CornerUpLeft,
  Copy,
  Edit2,
  Pin,
  Trash2,
  X,
  Forward,
  Loader2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../data/api';
import ImagePreviewModal from '../Imagepreviewmodal';

const LONG_PRESS_MS = 500;

/**
 * NOTE on API coverage (task-comments now supports is_pinned and
 * replyon_comment_id in add / edit / list, in addition to list / add / edit / delete):
 *  - Pin persists via `is_pinned` (0/1), sent on add (always 0 for new
 *    messages) and toggled via `edit`.
 *  - Reply persists via `replyon_comment_id` (0 = no reply), sent on add and
 *    resolved back into a `replyTo` preview by looking up the parent comment
 *    in the same list response.
 *  - Everything (list/add/edit/delete, attachments, pin, reply) is wired to
 *    the real API below.
 */

// Turns "2026-08-10 05:13:42.743" (or any Date-parseable string) into a
// normal, human-readable "10 Aug 2026, 5:13 AM" style string.
function formatDateTime(dateStr) {
  if (!dateStr) return '';
  const iso = dateStr.includes('T') ? dateStr : dateStr.replace(' ', 'T');
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return dateStr;

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = d.getDate();
  const month = months[d.getMonth()];
  const year = d.getFullYear();
  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${day} ${month} ${year}, ${hours}:${minutes} ${ampm}`;
}

// Reads a File into a base64 data URL string, for sending as the
// `attachment` field on the add-comment API call.
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });
}

// Maps the raw API list into the UI's comment shape. Takes the *whole* list
// (not one row at a time) because resolving `replyon_comment_id` into a
// preview (name + text/photo) requires looking up the parent comment.
function buildCommentsFromApi(list, currentExecId) {
  const byId = {};
  list.forEach((raw) => {
    byId[String(raw.comment_id)] = raw;
  });

  return list.map((raw) => {
    const isMine = String(raw.commented_by) === String(currentExecId);
    const hasAttachment = !!raw.attachment;
    const replyId =
      raw.replyon_comment_id && String(raw.replyon_comment_id) !== '0'
        ? String(raw.replyon_comment_id)
        : null;
    const parent = replyId ? byId[replyId] : null;

    return {
      id: raw.comment_id,
      sender: isMine ? 'user' : 'other',
      name: raw.commented_by_name,
      avatar: `https://ui-avatars.com/api/?background=E0E7FF&color=1E1B4B&name=${encodeURIComponent(
        raw.commented_by_name || 'U',
      )}`,
      text: hasAttachment ? undefined : raw.comment,
      image: hasAttachment ? raw.attachment : undefined,
      fileName: hasAttachment ? String(raw.attachment).split('/').pop() : undefined,
      fileSize: undefined,
      time: formatDateTime(raw.commented_date),
      status: isMine ? 'read' : undefined,
      isPinned: String(raw.is_pinned) === '1',
      isEdited: false, // API gives no signal of edit history
      replyOnCommentId: replyId,
      replyTo: parent
        ? {
            name: String(parent.commented_by) === String(currentExecId) ? 'You' : parent.commented_by_name,
            text: parent.attachment ? String(parent.attachment).split('/').pop() || 'Photo' : parent.comment,
          }
        : null,
    };
  });
}

export default function CommentModal({ onClose, taskTitle, taskId, onCommented }) {
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
  const executiveId = userInfo.Employee_Cd;

  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [sending, setSending] = useState(false);
  const [deletingIds, setDeletingIds] = useState(new Set());

  const [messageText, setMessageText] = useState('');
  const [previewImage, setPreviewImage] = useState(null);
  const [selectedIds, setSelectedIds] = useState(new Set()); // multi-select set
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [replyToComment, setReplyToComment] = useState(null);
  const [copyToast, setCopyToast] = useState(false);
  const [pinnedIndex, setPinnedIndex] = useState(0);

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const textInputRef = useRef(null);
  const msgRefs = useRef({});
  const longPressTimer = useRef(null);

  const selectionActive = selectedIds.size > 0;

  // ── Fetch comments from server ───────────────────────────────────────────
  const fetchComments = useCallback(
    ({ silent = false } = {}) => {
      if (!taskId) return;
      if (!silent) setLoadingComments(true);
      api
        .post('task-comments', { operation: 'list', task_id: taskId, executive_id: executiveId })
        .then(({ data: body }) => {
          if (body?.error) {
            toast.error(body.message || 'Failed to load comments.');
            return;
          }
          const list = Array.isArray(body?.data) ? body.data : [];
          setComments(buildCommentsFromApi(list, executiveId));
        })
        .catch((err) => {
          console.error('Failed to load comments', err);
          toast.error(err.response?.data?.message || 'Failed to load comments.');
        })
        .finally(() => {
          if (!silent) setLoadingComments(false);
        });
    },
    [taskId, executiveId],
  );

  useEffect(() => {
    fetchComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [taskId]);

  // ── Scroll ──────────────────────────────────────────────────────────────
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [comments.length]);

  // ── Long-press handlers ──────────────────────────────────────────────────
  const startLongPress = useCallback((comment) => {
    longPressTimer.current = setTimeout(() => {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.add(comment.id);
        return next;
      });
      if (navigator.vibrate) navigator.vibrate(50);
    }, LONG_PRESS_MS);
  }, []);

  const cancelLongPress = useCallback(() => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  }, []);

  const dismissSelection = () => setSelectedIds(new Set());

  // Tap while selection active → toggle that message
  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      if (next.size === 0) return new Set(); // deactivate if none left
      return next;
    });
  };

  // ── Message send / edit (wired to task-comments add/edit) ───────────────
  const handleSendMessage = async () => {
    const text = messageText.trim();
    if (!text || sending || !taskId) return;

    setSending(true);
    try {
      if (editingCommentId) {
        // Preserve this comment's existing pin/reply state — edit only
        // changes the text, it shouldn't silently clear pin/reply on save.
        const existing = comments.find((c) => c.id === editingCommentId);
        const { data } = await api.post('task-comments', {
          operation: 'edit',
          task_id: taskId,
          executive_id: executiveId,
          comment: text,
          comment_id: editingCommentId,
          replyon_comment_id: existing?.replyOnCommentId || 0,
          is_pinned: existing?.isPinned ? 1 : 0,
        });
        if (data?.error) throw new Error(data.message);

        setComments((prev) =>
          prev.map((c) => (c.id === editingCommentId ? { ...c, text, isEdited: true } : c)),
        );
        setEditingCommentId(null);
        toast.success(data.message || 'Comment updated.');
      } else {
        const { data } = await api.post('task-comments', {
          operation: 'add',
          task_id: taskId,
          executive_id: executiveId,
          comment: text,
          replyon_comment_id: replyToComment ? replyToComment.id : 0,
          is_pinned: 0,
        });
        if (data?.error) throw new Error(data.message);

        const newMsg = {
          id: data.comment_id || Date.now(),
          sender: 'user',
          name: userInfo.Employee_Name || 'You',
          text,
          time: formatDateTime(new Date().toISOString()),
          status: 'delivered',
          isPinned: false,
          replyOnCommentId: replyToComment ? replyToComment.id : null,
          replyTo: replyToComment
            ? {
                name: replyToComment.sender === 'user' ? 'You' : replyToComment.name,
                text: replyToComment.text || replyToComment.fileName || 'Photo',
              }
            : null,
        };
        setComments((prev) => [...prev, newMsg]);
        setReplyToComment(null);
        toast.success(data.message || 'Comment added.');
      }
      setMessageText('');
      onCommented?.();
    } catch (err) {
      console.error('Failed to save comment', err);
      toast.error(err.response?.data?.message || err.message || 'Failed to save comment.');
    } finally {
      setSending(false);
    }
  };

  // Sends the picked file to the server as part of `add`, using the
  // `attachment` key (base64 data URL). Comment text is left empty since
  // this message is image-only.
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || sending || !taskId) return;

    const imageUrl = URL.createObjectURL(file);
    const sizeInMb = (file.size / (1024 * 1024)).toFixed(1) + ' MB';

    setSending(true);
    try {
      const base64 = await fileToBase64(file);
      const { data } = await api.post('task-comments', {
        operation: 'add',
        task_id: taskId,
        executive_id: executiveId,
        comment: '',
        attachment: base64,
        replyon_comment_id: replyToComment ? replyToComment.id : 0,
        is_pinned: 0,
      });
      if (data?.error) throw new Error(data.message);

      const newMsg = {
        id: data.comment_id || Date.now(),
        sender: 'user',
        name: userInfo.Employee_Name || 'You',
        image: imageUrl,
        fileName: file.name,
        fileSize: sizeInMb,
        time: formatDateTime(new Date().toISOString()),
        status: 'delivered',
        isPinned: false,
        replyOnCommentId: replyToComment ? replyToComment.id : null,
        replyTo: replyToComment
          ? {
              name: replyToComment.sender === 'user' ? 'You' : replyToComment.name,
              text: replyToComment.text || replyToComment.fileName || 'Photo',
            }
          : null,
      };
      setComments((prev) => [...prev, newMsg]);
      setReplyToComment(null);
      toast.success(data.message || 'Attachment sent.');
      onCommented?.();
    } catch (err) {
      console.error('Failed to send attachment', err);
      toast.error(err.response?.data?.message || err.message || 'Failed to send attachment.');
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // ── Action handlers ───────────────────────────────────────────────────────
  const getSelectedComments = () => comments.filter((c) => selectedIds.has(c.id));
  const getSingleSelected = () => {
    if (selectedIds.size !== 1) return null;
    return comments.find((c) => selectedIds.has(c.id)) || null;
  };

  const handleReply = () => {
    const single = getSingleSelected();
    if (!single) return;
    setReplyToComment(single);
    dismissSelection();
    setTimeout(() => textInputRef.current?.focus(), 50);
  };

  // Robust clipboard copy — works in HTTP / dev (no secure-context required)
  const copyToClipboard = (text) => {
    if (!text) return false;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).catch(() => legacyCopy(text));
      return true;
    }
    return legacyCopy(text);
  };

  const legacyCopy = (text) => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopy = () => {
    const selected = getSelectedComments();
    const textToCopy = selected
      .map((c) => c.text || c.fileName || '')
      .filter(Boolean)
      .join('\n');

    if (textToCopy) {
      copyToClipboard(textToCopy);
      setCopyToast(true);
      setTimeout(() => setCopyToast(false), 2000);
    }
    dismissSelection();
  };

  const handleEdit = () => {
    const single = getSingleSelected();
    if (!single) return;
    setEditingCommentId(single.id);
    setMessageText(single.text || '');
    dismissSelection();
    setTimeout(() => textInputRef.current?.focus(), 50);
  };

  // Pin: persisted via `edit` with is_pinned (0/1). Text and reply target are
  // resent unchanged so toggling pin doesn't clobber them.
  const handlePinSelected = async () => {
    const ids = Array.from(selectedIds);
    if (ids.length === 0) return;
    const targetPinned = !getSelectedComments().every((c) => c.isPinned);
    dismissSelection();

    const results = await Promise.allSettled(
      ids.map((id) => {
        const existing = comments.find((c) => c.id === id);
        return api.post('task-comments', {
          operation: 'edit',
          task_id: taskId,
          executive_id: executiveId,
          comment_id: id,
          comment: existing?.text || '',
          replyon_comment_id: existing?.replyOnCommentId || 0,
          is_pinned: targetPinned ? 1 : 0,
        });
      }),
    );

    const succeededIds = [];
    results.forEach((res, idx) => {
      const id = ids[idx];
      if (res.status === 'fulfilled' && !res.value.data?.error) {
        succeededIds.push(id);
      } else {
        const msg =
          res.status === 'fulfilled'
            ? res.value.data?.message
            : res.reason?.response?.data?.message || res.reason?.message;
        toast.error(msg || 'Failed to update pin.');
      }
    });

    if (succeededIds.length > 0) {
      setComments((prev) => {
        const updated = prev.map((c) =>
          succeededIds.includes(c.id) ? { ...c, isPinned: targetPinned } : c,
        );
        const newPinned = updated.filter((c) => c.isPinned);
        if (pinnedIndex >= newPinned.length) setPinnedIndex(Math.max(0, newPinned.length - 1));
        return updated;
      });
      onCommented?.();
    }
  };

  // Pin from banner unpin button (single) — same edit call, toggled off.
  const handlePinSingle = async (commentId) => {
    const existing = comments.find((c) => c.id === commentId);
    if (!existing) return;
    const targetPinned = !existing.isPinned;

    try {
      const { data } = await api.post('task-comments', {
        operation: 'edit',
        task_id: taskId,
        executive_id: executiveId,
        comment_id: commentId,
        comment: existing.text || '',
        replyon_comment_id: existing.replyOnCommentId || 0,
        is_pinned: targetPinned ? 1 : 0,
      });
      if (data?.error) throw new Error(data.message);

      setComments((prev) => {
        const updated = prev.map((c) => (c.id === commentId ? { ...c, isPinned: targetPinned } : c));
        const newPinned = updated.filter((c) => c.isPinned);
        if (pinnedIndex >= newPinned.length) setPinnedIndex(Math.max(0, newPinned.length - 1));
        return updated;
      });
      onCommented?.();
    } catch (err) {
      console.error('Failed to toggle pin', err);
      toast.error(err.response?.data?.message || err.message || 'Failed to update pin.');
    }
  };

  // Delete: wired to task-comments delete, called once per selected comment.
  const handleDeleteSelected = async () => {
    const ids = Array.from(selectedIds);
    if (ids.length === 0) return;

    setDeletingIds(new Set(ids));
    dismissSelection();

    const results = await Promise.allSettled(
      ids.map((id) =>
        api.post('task-comments', {
          operation: 'delete',
          executive_id: executiveId,
          comment_id: id,
        }),
      ),
    );

    const succeededIds = [];
    results.forEach((res, idx) => {
      const id = ids[idx];
      if (res.status === 'fulfilled' && !res.value.data?.error) {
        succeededIds.push(id);
      } else {
        const msg =
          res.status === 'fulfilled'
            ? res.value.data?.message
            : res.reason?.response?.data?.message || res.reason?.message;
        toast.error(msg || 'Failed to delete a comment.');
      }
    });

    if (succeededIds.length > 0) {
      setComments((prev) => prev.filter((c) => !succeededIds.includes(c.id)));
      if (succeededIds.includes(editingCommentId)) {
        setEditingCommentId(null);
        setMessageText('');
      }
      toast.success(`Deleted ${succeededIds.length} comment${succeededIds.length > 1 ? 's' : ''}.`);
      onCommented?.();
    }
    setDeletingIds(new Set());
  };

  const cancelEdit = () => {
    setEditingCommentId(null);
    setMessageText('');
  };
  const cancelReply = () => setReplyToComment(null);

  // ── Pinned banner ────────────────────────────────────────────────────────
  const pinnedComments = comments.filter((c) => c.isPinned);

  const handlePinnedBannerClick = () => {
    if (pinnedComments.length === 0) return;
    const nextIndex = (pinnedIndex + 1) % pinnedComments.length;
    setPinnedIndex(nextIndex);
    const el = msgRefs.current[pinnedComments[nextIndex].id];
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleUnpinFromBanner = (e) => {
    e.stopPropagation();
    if (pinnedComments.length === 0) return;
    handlePinSingle(pinnedComments[pinnedIndex % pinnedComments.length].id);
  };

  // ── Shared long-press & tap event props factory ───────────────────────────
  const longPressProps = (comment) => ({
    onMouseDown: () => startLongPress(comment),
    onMouseUp: cancelLongPress,
    onMouseLeave: cancelLongPress,
    onTouchStart: (e) => {
      e.preventDefault();
      startLongPress(comment);
    },
    onTouchEnd: cancelLongPress,
    onTouchMove: cancelLongPress,
    onContextMenu: (e) => {
      e.preventDefault();
      setSelectedIds((prev) => {
        const n = new Set(prev);
        n.add(comment.id);
        return n;
      });
    },
    onClick: selectionActive
      ? (e) => {
          e.stopPropagation();
          toggleSelect(comment.id);
        }
      : undefined,
  });

  const isSelected = (id) => selectedIds.has(id);

  // Derived flags for toolbar button visibility
  const single = getSingleSelected();
  const multiSelect = selectedIds.size > 1;
  const canReply = selectedIds.size === 1;
  const canCopy =
    selectedIds.size === 1
      ? !!(single?.text || single?.fileName)
      : getSelectedComments().some((c) => c.text || c.fileName);
  const canEdit = selectedIds.size === 1 && single?.sender === 'user' && !!single?.text;
  const allPinned = getSelectedComments().every((c) => c.isPinned);

  return (
    <div style={styles.overlay}>
      <div style={styles.container}>
        {/* ── Header: normal OR selection mode ── */}
        {selectionActive ? (
          <header style={styles.selectionHeader}>
            <button style={styles.selHeaderBtn} onClick={dismissSelection} aria-label="Cancel selection">
              <ChevronLeft size={22} color="#FFFFFF" />
            </button>

            <span style={styles.selHeaderCount}>{selectedIds.size}</span>

            <div style={styles.selHeaderActions}>
              {!multiSelect && (
                <>
                  {canReply && (
                    <button style={styles.selHeaderBtn} onClick={handleReply} aria-label="Reply" title="Reply">
                      <CornerUpLeft size={20} color="#FFFFFF" />
                    </button>
                  )}

                  <button
                    style={styles.selHeaderBtn}
                    onClick={handlePinSelected}
                    aria-label={allPinned ? 'Unpin' : 'Pin'}
                    title={allPinned ? 'Unpin' : 'Pin'}
                  >
                    <Pin size={20} color={allPinned ? '#FCD34D' : '#FFFFFF'} fill={allPinned ? '#FCD34D' : 'none'} />
                  </button>

                  {canCopy && (
                    <button style={styles.selHeaderBtn} onClick={handleCopy} aria-label="Copy" title="Copy">
                      <Copy size={20} color="#FFFFFF" />
                    </button>
                  )}

                  {canEdit && (
                    <button style={styles.selHeaderBtn} onClick={handleEdit} aria-label="Edit" title="Edit">
                      <Edit2 size={20} color="#FFFFFF" />
                    </button>
                  )}

                  <button style={styles.selHeaderBtn} onClick={handleDeleteSelected} aria-label="Delete" title="Delete">
                    <Trash2 size={20} color="#FFFFFF" />
                  </button>
                </>
              )}

              {multiSelect && (
                <>
                  {canCopy && (
                    <button style={styles.selHeaderBtn} onClick={handleCopy} aria-label="Copy" title="Copy">
                      <Copy size={20} color="#FFFFFF" />
                    </button>
                  )}

                  <button style={styles.selHeaderBtn} onClick={handleDeleteSelected} aria-label="Delete" title="Delete">
                    <Trash2 size={20} color="#FFFFFF" />
                  </button>
                </>
              )}
            </div>
          </header>
        ) : (
          <header style={styles.header}>
            <button style={styles.backBtn} onClick={onClose} aria-label="Go back">
              <ChevronLeft size={22} color="#1E1B4B" />
            </button>
            <h1 style={styles.headerTitle}>Comments</h1>
            <div style={{ width: 36 }} />
          </header>
        )}

        {/* Copy toast */}
        {copyToast && <div style={styles.toast}>Copied to clipboard</div>}

        {/* Pinned Messages Banner */}
        {pinnedComments.length > 0 &&
          (() => {
            const shown = pinnedComments[pinnedIndex % pinnedComments.length];
            const isImage = !!shown.image;
            return (
              <div style={styles.pinnedBanner} onClick={handlePinnedBannerClick} role="button" tabIndex={0}>
                <div style={styles.pinnedProgressLines}>
                  {pinnedComments.map((_, i) => (
                    <div
                      key={i}
                      style={{
                        ...styles.pinnedProgressLine,
                        background: i === pinnedIndex % pinnedComments.length ? '#040767' : '#C7D2FE',
                      }}
                    />
                  ))}
                </div>
                <div style={styles.pinnedIconWrap}>
                  <Pin size={16} color="#040767" fill="#040767" />
                </div>
                <div style={styles.pinnedContent}>
                  <span style={styles.pinnedLabel}>Pinned Message</span>
                  <div style={styles.pinnedPreviewRow}>
                    {isImage && <img src={shown.image} alt="pinned" style={styles.pinnedThumb} />}
                    <span style={styles.pinnedPreviewText}>
                      {isImage ? `📷 ${shown.fileName || 'Photo'}` : shown.text}
                    </span>
                  </div>
                </div>
                <button style={styles.pinnedCloseBtn} onClick={handleUnpinFromBanner} aria-label="Unpin" type="button">
                  <X size={16} color="#64748B" />
                </button>
              </div>
            );
          })()}

        {/* Chat backdrop when selection active */}
        {selectionActive && <div style={styles.selectionBackdrop} onClick={dismissSelection} />}

        {/* Chat Body */}
        <div style={styles.chatBody}>
          {loadingComments ? (
            <div style={styles.loadingWrap}>
              <Loader2 size={18} className="spin" />
              <span>Loading comments…</span>
            </div>
          ) : comments.length === 0 ? (
            <div style={styles.loadingWrap}>
              <span>No comments yet. Say something!</span>
            </div>
          ) : (
            comments.map((item) => {
              const selected = isSelected(item.id);
              const isDeleting = deletingIds.has(item.id);
              const lp = longPressProps(item);

              if (item.sender === 'user') {
                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      msgRefs.current[item.id] = el;
                    }}
                    style={{
                      ...styles.userMsgWrapper,
                      ...(selected ? styles.selectedMsgWrapper : {}),
                      ...(isDeleting ? { opacity: 0.4 } : {}),
                    }}
                    {...lp}
                  >
                    {selectionActive && (
                      <div style={styles.checkWrapperRight}>
                        <div style={{ ...styles.checkCircle, ...(selected ? styles.checkCircleActive : {}) }}>
                          {selected && <span style={styles.checkTick}>✓</span>}
                        </div>
                      </div>
                    )}

                    {item.name && <div style={styles.userSenderName}>{item.name}</div>}

                    {item.isPinned && (
                      <div style={styles.pinnedBadge}>
                        <Pin size={11} color="#93C5FD" /> Pinned
                      </div>
                    )}

                    {item.replyTo && (
                      <div style={styles.replySnippetInMsg}>
                        <div style={styles.replySnippetName}>{item.replyTo.name}</div>
                        <div style={styles.replySnippetText}>{item.replyTo.text}</div>
                      </div>
                    )}

                    {item.text && (
                      <div style={{ ...styles.userTextBubble, ...(selected ? styles.selectedBubble : {}) }}>
                        {item.text}
                      </div>
                    )}

                    {item.image && (
                      <div
                        style={{ ...styles.userCardBubble, ...(selected ? styles.selectedBubble : {}) }}
                        onClick={!selectionActive ? () => setPreviewImage(item.image) : undefined}
                      >
                        <div style={styles.imageContainer}>
                          <img src={item.image} alt={item.fileName} style={styles.cardImage} />
                        </div>
                        <div style={styles.cardFooter}>
                          <span style={styles.fileName}>{item.fileName}</span>
                          {item.fileSize && <span style={styles.fileSize}>{item.fileSize}</span>}
                        </div>
                      </div>
                    )}

                    <div style={styles.timeAndStatus}>
                      {item.isEdited && <span style={styles.editedLabel}>Edited • </span>}
                      <span>{item.time}</span>
                      {item.status === 'read' ? (
                        <CheckCheck size={14} color="#153B8F" strokeWidth={2.5} />
                      ) : (
                        <Check size={14} color="#64748B" strokeWidth={2.5} />
                      )}
                    </div>
                  </div>
                );
              }

              // Other sender
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    msgRefs.current[item.id] = el;
                  }}
                  style={{
                    ...styles.otherMsgGroup,
                    ...(selected ? styles.selectedMsgWrapper : {}),
                    ...(isDeleting ? { opacity: 0.4 } : {}),
                  }}
                  {...lp}
                >
                  {selectionActive && (
                    <div style={styles.checkWrapperLeft}>
                      <div style={{ ...styles.checkCircle, ...(selected ? styles.checkCircleActive : {}) }}>
                        {selected && <span style={styles.checkTick}>✓</span>}
                      </div>
                    </div>
                  )}

                  <div style={styles.otherSenderName}>
                    {item.name}
                    {item.isPinned && (
                      <span style={styles.otherPinnedTag}>
                        <Pin size={11} color="#64748B" /> Pinned
                      </span>
                    )}
                  </div>
                  <div style={styles.otherRow}>
                    <img src={item.avatar} alt={item.name} style={styles.avatar} />
                    {item.image ? (
                      <div
                        style={{ ...styles.otherBubble, padding: 6, cursor: 'pointer' }}
                        onClick={() => setPreviewImage(item.image)}
                      >
                        <div style={styles.imageContainer}>
                          <img src={item.image} alt={item.fileName} style={styles.cardImage} />
                        </div>
                      </div>
                    ) : (
                      <div style={{ ...styles.otherBubble, ...(selected ? styles.selectedOtherBubble : {}) }}>
                        {item.text}
                      </div>
                    )}
                  </div>
                  <div style={styles.otherTime}>{item.time}</div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Reply context banner */}
        {replyToComment && (
          <div style={styles.contextBanner}>
            <div style={styles.contextInfo}>
              <div style={styles.contextTitle}>
                Replying to {replyToComment.sender === 'user' ? 'yourself' : replyToComment.name}
              </div>
              <div style={styles.contextSubtitle}>
                {replyToComment.text || replyToComment.fileName || 'Photo'}
              </div>
            </div>
            <button style={styles.cancelContextBtn} onClick={cancelReply} type="button">
              <X size={16} color="#64748B" />
            </button>
          </div>
        )}

        {/* Edit context banner */}
        {editingCommentId && (
          <div style={{ ...styles.contextBanner, borderLeftColor: '#EAB308' }}>
            <div style={styles.contextInfo}>
              <div style={styles.contextTitle}>Editing Message</div>
              <div style={styles.contextSubtitle}>Press send to update</div>
            </div>
            <button style={styles.cancelContextBtn} onClick={cancelEdit} type="button">
              <X size={16} color="#64748B" />
            </button>
          </div>
        )}

        {/* Input bar — hidden while selection is active */}
        {!selectionActive && (
          <div style={styles.inputArea}>
            <div style={styles.inputPill}>
              <button style={styles.iconBtn} onClick={() => fileInputRef.current?.click()} aria-label="Attach file" type="button" disabled={sending}>
                <Paperclip size={20} color="#64748B" />
              </button>
              <button style={styles.iconBtn} onClick={() => cameraInputRef.current?.click()} aria-label="Take picture" type="button" disabled={sending}>
                <Camera size={20} color="#64748B" />
              </button>
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} style={{ display: 'none' }} accept="image/*,.pdf,.doc,.docx" />
              <input type="file" ref={cameraInputRef} onChange={handleFileUpload} style={{ display: 'none' }} accept="image/*" capture="environment" />
              <input
                type="text"
                ref={textInputRef}
                placeholder={editingCommentId ? 'Edit message...' : 'Type a message...'}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={sending}
                style={styles.textInput}
              />
              <button
                style={{ ...styles.sendBtn, opacity: sending || !messageText.trim() ? 0.6 : 1 }}
                onClick={handleSendMessage}
                disabled={sending || !messageText.trim()}
                aria-label={editingCommentId ? 'Save edit' : 'Send message'}
                type="button"
              >
                {sending ? (
                  <Loader2 size={16} color="#FFFFFF" className="spin" />
                ) : (
                  <Send size={16} color="#FFFFFF" style={{ marginLeft: 2 }} />
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {previewImage && <ImagePreviewModal src={previewImage} alt="Preview" onClose={() => setPreviewImage(null)} />}
    </div>
  );
}

/* ─── Styles ──────────────────────────────────────────────────────────────── */
const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 1200,
    background: '#FAF9FF',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'stretch',
    paddingBottom: 'env(safe-area-inset-bottom)',
    boxSizing: 'border-box',
  },
  container: {
    width: '100%',
    maxWidth: '430px',
    minHeight: '100dvh',
    maxHeight: '100dvh',
    display: 'flex',
    flexDirection: 'column',
    background: '#FAF9FF',
    position: 'relative',
    boxShadow: '0 0 20px rgba(0,0,0,0.08)',
    overflow: 'hidden',
    boxSizing: 'border-box',
  },

  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 20px 14px',
    background: '#FAF9FF',
    borderBottom: '1px solid #F1F0FB',
    zIndex: 20,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: '50%',
    border: '1px solid #E2E8F0',
    background: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 700,
    color: '#1E1B4B',
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },

  selectionHeader: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 8px',
    background: '#040767',
    zIndex: 20,
    gap: 4,
    minHeight: 56,
  },
  selHeaderBtn: {
    background: 'transparent',
    border: 'none',
    width: 40,
    height: 40,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    borderRadius: '50%',
    flexShrink: 0,
  },
  selHeaderCount: {
    fontSize: 18,
    fontWeight: 700,
    color: '#FFFFFF',
    flex: 1,
    paddingLeft: 4,
  },
  selHeaderActions: {
    display: 'flex',
    alignItems: 'center',
    gap: 0,
  },

  toast: {
    position: 'absolute',
    top: 70,
    left: '50%',
    transform: 'translateX(-50%)',
    background: '#1E293B',
    color: '#FFFFFF',
    padding: '8px 16px',
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 500,
    zIndex: 100,
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    whiteSpace: 'nowrap',
  },

  pinnedBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '8px 12px 8px 16px',
    background: '#FFFFFF',
    borderBottom: '1.5px solid #E0E7FF',
    cursor: 'pointer',
    position: 'relative',
    userSelect: 'none',
    minHeight: 52,
    zIndex: 15,
  },
  pinnedProgressLines: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    display: 'flex',
    gap: 3,
    padding: '0 16px',
  },
  pinnedProgressLine: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    transition: 'background 0.2s ease',
  },
  pinnedIconWrap: {
    flexShrink: 0,
    width: 32,
    height: 32,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 3,
  },
  pinnedContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    overflow: 'hidden',
    marginTop: 3,
  },
  pinnedLabel: {
    fontSize: 11,
    fontWeight: 700,
    color: '#040767',
    letterSpacing: 0.3,
  },
  pinnedPreviewRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    overflow: 'hidden',
  },
  pinnedThumb: {
    width: 32,
    height: 32,
    borderRadius: 4,
    objectFit: 'cover',
    flexShrink: 0,
    border: '1px solid #E2E8F0',
  },
  pinnedPreviewText: {
    fontSize: 13,
    color: '#334155',
    fontWeight: 400,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: '100%',
  },
  pinnedCloseBtn: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: 6,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    borderRadius: '50%',
    marginTop: 3,
  },

  selectionBackdrop: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(0,0,0,0.35)',
    zIndex: 10,
  },

  checkWrapperRight: {
    alignSelf: 'flex-end',
    marginBottom: 4,
    marginRight: 4,
  },
  checkWrapperLeft: {
    marginBottom: 4,
    marginLeft: 4,
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: '50%',
    border: '2px solid #CBD5E1',
    background: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.15s ease',
  },
  checkCircleActive: {
    background: '#040767',
    borderColor: '#040767',
  },
  checkTick: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 700,
    lineHeight: 1,
  },

  chatBody: {
    flex: 1,
    overflowY: 'auto',
    padding: '16px 16px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    backgroundImage: `
      linear-gradient(rgba(255, 255, 255, 0.77), rgba(255, 255, 255, 0.77)),
      url('/icons/commentbg.png')
    `,
    backgroundRepeat: 'repeat',
    backgroundSize: '240px auto',
    boxSizing: 'border-box',
    position: 'relative',
    zIndex: 11,
  },

  loadingWrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 24,
    color: '#64748B',
    fontSize: 13,
    fontWeight: 500,
  },

  userMsgWrapper: {
    alignSelf: 'flex-end',
    maxWidth: '82%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    cursor: 'pointer',
    userSelect: 'none',
    WebkitUserSelect: 'none',
    transition: 'transform 0.1s ease',
  },
  selectedMsgWrapper: {
    transform: 'scale(1.02)',
  },
  userSenderName: {
    fontSize: 12,
    fontWeight: 700,
    color: '#1E1B4B',
    marginBottom: 4,
    marginRight: 4,
    textAlign: 'right',
  },
  userTextBubble: {
    background: '#040767',
    color: '#FFFFFF',
    padding: '14px 16px',
    borderRadius: '20px 20px 2px 20px',
    fontSize: 14,
    lineHeight: 1.45,
    fontWeight: 400,
    boxShadow: '0 2px 8px rgba(4, 7, 103, 0.15)',
    wordBreak: 'break-word',
    transition: 'box-shadow 0.15s',
  },
  selectedBubble: {
    boxShadow: '0 0 0 3px #FCD34D, 0 4px 16px rgba(4,7,103,0.3)',
  },
  userCardBubble: {
    background: '#040767',
    borderRadius: '20px 20px 2px 20px',
    padding: 6,
    cursor: 'pointer',
    boxShadow: '0 2px 10px rgba(4, 7, 103, 0.18)',
    width: '100%',
    boxSizing: 'border-box',
    transition: 'box-shadow 0.15s',
  },
  selectedOtherBubble: {
    boxShadow: '0 0 0 3px #FCD34D, 0 4px 16px rgba(0,0,0,0.15)',
  },
  imageContainer: {
    width: '100%',
    maxHeight: 190,
    borderRadius: 16,
    overflow: 'hidden',
    background: '#000',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  cardFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px 10px 4px',
    color: '#FFFFFF',
  },
  fileName: {
    fontSize: 13,
    fontWeight: 500,
    opacity: 0.95,
  },
  fileSize: {
    fontSize: 12,
    opacity: 0.75,
  },
  timeAndStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 11,
    color: '#64748B',
    marginTop: 4,
    fontWeight: 500,
  },
  editedLabel: {
    fontStyle: 'italic',
    color: '#94A3B8',
  },
  pinnedBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 10,
    fontWeight: 600,
    color: '#93C5FD',
    marginBottom: 4,
  },
  replySnippetInMsg: {
    background: 'rgba(255,255,255,0.15)',
    borderLeft: '3px solid #60A5FA',
    borderRadius: '8px',
    padding: '6px 10px',
    marginBottom: 6,
    maxWidth: '100%',
  },
  replySnippetName: {
    fontSize: 11,
    fontWeight: 700,
    color: '#93C5FD',
  },
  replySnippetText: {
    fontSize: 12,
    color: '#0a0101',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: 200,
  },

  otherMsgGroup: {
    alignSelf: 'flex-start',
    maxWidth: '82%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    cursor: 'pointer',
    userSelect: 'none',
    WebkitUserSelect: 'none',
    transition: 'transform 0.1s ease',
  },
  otherSenderName: {
    fontSize: 13,
    fontWeight: 700,
    color: '#1E1B4B',
    marginBottom: 6,
    marginLeft: 40,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  otherPinnedTag: {
    fontSize: 10,
    fontWeight: 500,
    color: '#64748B',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 2,
  },
  otherRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 8,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: '50%',
    objectFit: 'cover',
    marginTop: 4,
    flexShrink: 0,
  },
  otherBubble: {
    background: '#F1F0FB',
    color: '#1E1B4B',
    padding: '14px 16px',
    borderRadius: '4px 20px 20px 20px',
    fontSize: 14,
    lineHeight: 1.45,
    fontWeight: 400,
    wordBreak: 'break-word',
    transition: 'box-shadow 0.15s',
  },
  otherTime: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 4,
    marginLeft: 40,
    fontWeight: 500,
  },

  contextBanner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: '#F8FAFC',
    borderLeft: '4px solid #040767',
    padding: '8px 16px',
    margin: '0 16px',
    borderRadius: '6px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
  },
  contextInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    overflow: 'hidden',
  },
  contextTitle: {
    fontSize: 12,
    fontWeight: 700,
    color: '#040767',
  },
  contextSubtitle: {
    fontSize: 12,
    color: '#64748B',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: 280,
  },
  cancelContextBtn: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: 4,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  inputArea: {
    padding: '12px 16px calc(12px + env(safe-area-inset-bottom))',
    background: '#FAF9FF',
    position: 'sticky',
    bottom: 0,
    zIndex: 20,
  },
  inputPill: {
    display: 'flex',
    alignItems: 'center',
    background: '#F1F0FB',
    borderRadius: 30,
    padding: '6px 10px 6px 14px',
    gap: 8,
    minHeight: 48,
    boxSizing: 'border-box',
  },
  iconBtn: {
    background: 'transparent',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
    cursor: 'pointer',
  },
  textInput: {
    flex: 1,
    border: 'none',
    background: 'transparent',
    outline: 'none',
    fontSize: 14,
    color: '#1E1B4B',
    minWidth: 0,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: '50%',
    background: '#040767',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
  },
};