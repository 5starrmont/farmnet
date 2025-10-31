# FarmNet Chat Widget Integration Guide

## Fixed Configuration

I've created a fixed version of your n8n workflow with the proper chat trigger configuration for embedding.

### Key Changes Made:

1. **Chat Trigger Configuration** (`farmnetbio-fixed.json`):
   - Changed mode from `webhook` to `embedded`
   - Added proper CORS configuration with `allowedOrigins: ["*"]`
   - Enhanced chat options with title, subtitle, and placeholder
   - Connected memory properly with `loadPreviousSession: "memory"`

2. **Enhanced System Prompt**:
   - Added **CRITICAL: Context Recognition** section at the top
   - Bean farmer responses are now prioritized
   - More specific and actionable guidance

## Implementation Options

### Option 1: Use the HTML File (Recommended)
I've created `farmnet-chat-widget.html` which includes:
- Complete styled chat interface
- Proper n8n chat widget integration
- FarmNet branding and features
- Mobile-responsive design

### Option 2: Embed in Your Existing Website

Add this script to your website:

```html
<!-- Add to your <head> section -->
<script type="module">
    import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js';
    
    createChat({
        webhookUrl: 'https://n8n.ndovu.guru/webhook/c1f8d15b-e096-47f8-922e-a7484ebbc25c/chat',
        target: '#chat-container', // Your div ID
        mode: 'window', // or 'fullscreen'
        defaultLanguage: 'en',
        showWelcomeScreen: true,
        theme: {
            primaryColor: '#16a085',
            secondaryColor: '#27ae60'
        }
    });
</script>

<!-- Add where you want the chat -->
<div id="chat-container"></div>
```

### Option 3: React Component Integration

For your React app (`src/components/ui/chat-widget.tsx`):

```tsx
import { useEffect, useRef } from 'react';

export function ChatWidget() {
    const chatRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const loadChat = async () => {
            const { createChat } = await import('@n8n/chat');
            
            if (chatRef.current) {
                createChat({
                    webhookUrl: 'https://n8n.ndovu.guru/webhook/c1f8d15b-e096-47f8-922e-a7484ebbc25c/chat',
                    target: chatRef.current,
                    mode: 'window',
                    defaultLanguage: 'en',
                    showWelcomeScreen: true,
                    theme: {
                        primaryColor: '#16a085',
                        secondaryColor: '#27ae60'
                    }
                });
            }
        };

        loadChat();
    }, []);

    return <div ref={chatRef} className="farmnet-chat" />;
}
```

## Next Steps

1. **Import the fixed workflow**:
   - Import `farmnetbio-fixed.json` into your n8n instance
   - Activate the workflow

2. **Test the chat**:
   - Open `farmnet-chat-widget.html` in a browser
   - Try messaging "I am a farmer of beans"
   - Should get specific bean farming guidance

3. **Deploy to your website**:
   - Use the HTML file as a standalone page, or
   - Integrate the script into your existing website

## CORS Configuration

Make sure your n8n chat trigger has:
- **Mode**: `embedded`
- **Allowed Origins**: `*` (or your specific domain)
- **Public**: `true`

## Troubleshooting

If you still get "server returned an error":
1. Check n8n workflow is active
2. Verify Groq API credentials are working
3. Test the webhook URL directly
4. Check browser console for CORS errors

The enhanced system prompt should now properly recognize "bean farmer" context and provide specific guidance instead of generic responses.