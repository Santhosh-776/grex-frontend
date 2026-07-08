"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuPortal, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { ChatMessage, ChatMember } from "@/services/mock/chat";
import { cn } from "@/lib/utils";

// Curated set of common chat reaction emojis
const REACTION_EMOJIS = [
    '👍', '❤️', '😂', '🎉', '🙏', '😮', '😢', '🔥',
    '👏', '🤔', '😍', '🥺', '💯', '✅', '🚀', '💪',
    '😅', '🤣', '😊', '🥳', '😎', '🫡', '🙌', '⭐',
    '😡', '💔', '🤦', '🤷', '👀', '🫶', '💡', '🎯',
];

function parseMarkdown(md: string): string {
    if (!md) return "";
    
    const lines = md.split("\n");
    let inList = false;
    let listType: "ul" | "ol" | null = null;
    const result: string[] = [];

    const closeList = () => {
        if (inList) {
            result.push(listType === "ol" ? "</ol>" : "</ul>");
            inList = false;
            listType = null;
        }
    };

    for (let line of lines) {
        const trimmed = line.trim();

        // 1. Headers
        if (trimmed.startsWith("### ")) {
            closeList();
            result.push(`<h3 class="text-label-md font-bold mt-3 mb-1 text-primary">${trimmed.slice(4)}</h3>`);
            continue;
        }
        if (trimmed.startsWith("## ")) {
            closeList();
            result.push(`<h2 class="text-body-lg font-bold mt-3 mb-1 text-primary">${trimmed.slice(3)}</h2>`);
            continue;
        }
        if (trimmed.startsWith("# ")) {
            closeList();
            result.push(`<h1 class="text-headline-md font-bold mt-4 mb-2 text-primary">${trimmed.slice(2)}</h1>`);
            continue;
        }

        // 2. Blockquotes
        if (trimmed.startsWith("> ")) {
            closeList();
            result.push(`<blockquote class="border-l-4 border-primary/30 pl-3 italic my-2 text-on-surface-variant/80">${trimmed.slice(2)}</blockquote>`);
            continue;
        }

        // 3. Unordered List Items: starts with "- " or "* "
        const ulMatch = line.match(/^(\s*)[-*]\s+(.*)$/);
        if (ulMatch) {
            if (!inList || listType !== "ul") {
                closeList();
                result.push('<ul class="list-disc pl-5 my-2 space-y-1">');
                inList = true;
                listType = "ul";
            }
            result.push(`<li>${ulMatch[2]}</li>`);
            continue;
        }

        // 4. Ordered List Items: starts with "1. ", "2. ", etc.
        const olMatch = line.match(/^(\s*)\d+\.\s+(.*)$/);
        if (olMatch) {
            if (!inList || listType !== "ol") {
                closeList();
                result.push('<ol class="list-decimal pl-5 my-2 space-y-1">');
                inList = true;
                listType = "ol";
            }
            result.push(`<li>${olMatch[2]}</li>`);
            continue;
        }

        // Empty line
        if (trimmed === "") {
            closeList();
            result.push("<div class='h-2'></div>");
            continue;
        }

        // Regular paragraph line
        closeList();
        result.push(`<p>${line}</p>`);
    }

    closeList();

    let html = result.join("\n");

    // Bold: **text** -> <strong>text</strong>
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-primary">$1</strong>');

    // Italic: *text* or _text_ -> <em>text</em>
    html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
    html = html.replace(/_(.*?)_/g, '<em class="italic">$1</em>');

    // Inline Code: `code` -> <code>code</code>
    html = html.replace(/`(.*?)`/g, '<code class="bg-primary-fixed/20 px-1.5 py-0.5 rounded text-sm font-mono text-primary font-medium">$1</code>');

    return html;
}

interface ChatMessageItemProps {
    message: ChatMessage;
    sender?: ChatMember;
    isMine?: boolean;
    onReply?: (messageId: string) => void;
    onReact?: (messageId: string, emoji: string) => void;
    onMoreActions?: (messageId: string, action: 'copy' | 'pin' | 'delete') => void;
    isAiChannel?: boolean;
}

export function ChatMessageItem({
    message,
    sender,
    isMine = false,
    onReply,
    onReact,
    onMoreActions,
    isAiChannel = false,
}: ChatMessageItemProps) {
    const senderName = sender?.name || "User";
    const avatarUrl = sender?.avatarUrl;

    return (
        <>
        <div className={cn("flex w-full mb-4 group", isMine ? "justify-end" : "justify-start")}>
            <div className={cn("flex max-w-[80%] lg:max-w-[70%]", isMine ? "justify-end" : "justify-start")}>
                {!isMine && (
                    avatarUrl ? (
                        <Image
                            src={avatarUrl}
                            alt={`${senderName} avatar`}
                            width={28}
                            height={28}
                            className="w-7 h-7 rounded-full object-cover shrink-0 self-end mb-1 mr-2"
                        />
                    ) : (
                        <div className={cn(
                            "w-7 h-7 rounded-full flex items-center justify-center shrink-0 self-end mb-1 mr-2",
                            message.isAiResponse 
                                ? "bg-primary/10 border border-primary/20 text-primary" 
                                : "bg-surface-container-highest text-on-surface-variant"
                        )}>
                            <span className="material-symbols-outlined text-[20px]">
                                {message.isAiResponse ? "smart_toy" : "account_circle"}
                            </span>
                        </div>
                    )
                )}

                <div className={cn("flex flex-col gap-1", isMine ? "items-end" : "items-start")}>
                    {/* Header: Name, Time, Pinned */}
                    <div className={cn("flex items-center gap-2 mb-1", isMine ? "flex-row-reverse" : "flex-row")}>
                        <span className="font-label-md text-on-surface">{senderName}</span>
                        <span className="font-body-sm text-on-surface-variant">{message.timestamp}</span>
                        {!isAiChannel && message.isPinned && (
                            <span className="material-symbols-outlined text-[16px] text-tertiary" title="Pinned message">push_pin</span>
                        )}
                    </div>

                    {/* Replied Message Snippet */}
                    {!isAiChannel && message.replyTo && (
                        <div className="flex items-center gap-2 text-sm text-on-surface-variant bg-surface-container-low p-2 rounded-md border border-outline-variant opacity-80 max-w-sm mb-1">
                            <span className="material-symbols-outlined text-[16px]">reply</span>
                            <div className="flex flex-col">
                                <span className="font-medium">{message.replyTo.senderName}</span>
                                <span className="truncate">{message.replyTo.text}</span>
                            </div>
                        </div>
                    )}

                    {/* Main Bubble & Hover Actions */}
                    <div className={cn("relative group/bubble flex items-center gap-2", isMine ? "flex-row-reverse" : "flex-row")}>
                        <div className={cn(
                            "flex flex-col relative px-3 py-2 rounded-2xl shadow-sm",
                            isMine
                                ? "bg-primary text-on-primary rounded-br-none"
                                : message.isAiResponse
                                    ? "bg-primary-fixed/20 text-on-surface rounded-bl-none border border-primary/10"
                                    : "bg-surface-container-low text-on-surface rounded-bl-none border border-outline-variant/30"
                        )}>
                    {!isMine && (
                        <span className="font-label-sm text-label-sm font-semibold mb-0.5" style={{ color: "var(--color-primary, #051b17)" }}>
                            {senderName}
                        </span>
                    )}

                    <div className="font-body-md text-body-md whitespace-pre-wrap break-words">
                        <div dangerouslySetInnerHTML={{ __html: parseMarkdown(message.text) }}></div>
                    </div>

                    {message.attachment && (
                        <div className={cn(
                            "mt-2 flex items-center gap-sm p-sm border rounded-lg max-w-sm hover:shadow-sm transition-shadow cursor-pointer",
                            isMine ? "bg-primary-container/20 border-primary-container/30" : "bg-surface-container-lowest border-outline-variant"
                        )}>
                            <div className="w-10 h-10 bg-error-container rounded flex items-center justify-center text-on-error-container shrink-0">
                                <span className="material-symbols-outlined">{message.attachment.icon}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="font-label-md text-label-md truncate">
                                    {message.attachment.name}
                                </div>
                                <div className="font-body-sm text-body-sm text-xs opacity-70">
                                    {message.attachment.size}
                                </div>
                            </div>
                        </div>
                    )}

                    <div className={cn(
                        "flex items-center gap-1 mt-1 text-[10px] self-end",
                        isMine ? "text-on-primary/80" : "text-on-surface-variant/80"
                    )}>
                        <span>{message.timestamp}</span>
                        {isMine && (
                            <span 
                                className={cn(
                                    "material-symbols-outlined text-[14px]",
                                    !message.id.startsWith("optimistic-") && 
                                    message.readByUserIds && 
                                    message.readByUserIds.some(uid => uid !== message.userId) 
                                        ? "text-cyan-300 font-bold" 
                                        : "opacity-60"
                                )}
                            >
                                {message.id.startsWith("optimistic-") ? "check" : "done_all"}
                            </span>
                        )}
                    </div>
                </div>

                {isAiChannel ? (
                    <div className={cn(
                        "opacity-0 group-hover:opacity-100 transition-opacity flex items-center self-center px-2",
                        isMine ? "flex-row-reverse" : "flex-row"
                    )}>
                        <Button 
                            variant="unstyled" 
                            size="icon-sm" 
                            title="Copy text"
                            className="text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full w-8 h-8 flex items-center justify-center transition-colors cursor-pointer"
                            onClick={() => {
                                navigator.clipboard.writeText(message.text || "");
                                onMoreActions?.(message.id, 'copy');
                            }}
                        >
                            <span className="material-symbols-outlined text-[18px]">content_copy</span>
                        </Button>
                    </div>
                ) : (
                    <MessageHoverActions
                        messageId={message.id}
                        isMine={isMine}
                        onReact={onReact}
                        onReply={onReply}
                        onCopy={() => {
                            navigator.clipboard.writeText(message.text || "");
                            onMoreActions?.(message.id, 'copy');
                        }}
                        onPin={() => onMoreActions?.(message.id, 'pin')}
                        onDelete={() => onMoreActions?.(message.id, 'delete')}
                    />
                )}
                    </div>
                </div>
            </div>
        </div>

        {/* Reactions */}
        {!isAiChannel && message.reactions && message.reactions.length > 0 && (
            <div className={cn("flex flex-wrap gap-1 mt-1", isMine ? "justify-end pr-10" : "justify-start pl-10")}>
                {message.reactions.map((reaction, i) => (
                    <button 
                        key={i} 
                        className="flex items-center gap-1 px-2 py-1 bg-surface-container-high hover:bg-surface-container-highest rounded-full border border-outline-variant text-xs"
                        onClick={() => onReact?.(message.id, reaction.emoji)}
                    >
                        <span>{reaction.emoji}</span>
                        <span className="text-on-surface-variant">{reaction.userIds.length}</span>
                    </button>
                ))}
            </div>
        )}
        </>
    );
}

function ReactionPickerAction({
    messageId,
    onReact,
}: {
    messageId: string;
    onReact?: (messageId: string, emoji: string) => void;
}) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full w-8 h-8 flex items-center justify-center outline-none transition-colors">
                <span className="material-symbols-outlined text-[18px]">add_reaction</span>
            </DropdownMenuTrigger>
            <DropdownMenuPortal>
                <DropdownMenuContent
                    align="start"
                    className="p-2 w-56 shadow-lg"
                    onClick={(e) => e.stopPropagation()}
                >
                    <p className="text-[10px] font-medium text-on-surface-variant uppercase tracking-wider mb-1.5 px-1">React</p>
                    <div className="grid grid-cols-8 gap-0.5">
                        {REACTION_EMOJIS.map((emoji) => (
                            <button
                                key={emoji}
                                type="button"
                                className="text-base p-1 hover:bg-surface-container-high rounded transition-colors text-center cursor-pointer leading-none"
                                onClick={() => onReact?.(messageId, emoji)}
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>
                </DropdownMenuContent>
            </DropdownMenuPortal>
        </DropdownMenu>
    );
}

function ReplyAction({ onClick }: { onClick?: () => void }) {
    return (
        <Button variant="unstyled" size="icon-sm" className="text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full w-8 h-8 flex items-center justify-center" onClick={onClick}>
            <span className="material-symbols-outlined text-[18px]">reply</span>
        </Button>
    );
}

function MoreOptionsAction({ onCopy, onPin, onDelete }: { onCopy?: () => void, onPin?: () => void, onDelete?: () => void }) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full w-8 h-8 flex items-center justify-center outline-none">
                <span className="material-symbols-outlined text-[18px]">more_vert</span>
            </DropdownMenuTrigger>
            <DropdownMenuPortal>
                <DropdownMenuContent align="end" className="w-40 font-label-md">
                    <DropdownMenuItem onClick={onCopy} className="cursor-pointer">
                        <span className="material-symbols-outlined mr-2 text-[18px]">content_copy</span>
                        Copy text
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={onPin} className="cursor-pointer">
                        <span className="material-symbols-outlined mr-2 text-[18px]">push_pin</span>
                        Pin message
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={onDelete} className="text-error focus:text-error cursor-pointer">
                        <span className="material-symbols-outlined mr-2 text-[18px]">delete</span>
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenuPortal>
        </DropdownMenu>
    );
}

interface MessageHoverActionsProps {
    messageId: string;
    isMine: boolean;
    onReact?: (messageId: string, emoji: string) => void;
    onReply?: (messageId: string) => void;
    onCopy?: () => void;
    onPin?: () => void;
    onDelete?: () => void;
}

function MessageHoverActions({ messageId, isMine, onReact, onReply, onCopy, onPin, onDelete }: MessageHoverActionsProps) {
    return (
        <div className={cn(
            "opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 self-center px-2",
            isMine ? "flex-row-reverse" : "flex-row"
        )}>
            <ReactionPickerAction messageId={messageId} onReact={onReact} />
            <ReplyAction onClick={() => onReply?.(messageId)} />
            <MoreOptionsAction onCopy={onCopy} onPin={onPin} onDelete={onDelete} />
        </div>
    );
}
