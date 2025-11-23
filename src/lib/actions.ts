"use server";

import { generateMarketingOffer } from "@/ai/flows/generate-marketing-offers";
import { convertVoiceToMarketingText } from "@/ai/flows/voice-to-marketing-text";
import { generateOfflineMarketingText } from "@/ai/flows/generate-offline-marketing-text";
import { suggestMessaging } from "@/ai/flows/suggest-messaging-for-customer-segments";
import { suggestCompetitivePricing } from "@/ai/flows/suggest-competitive-pricing";
import { generateSocialPostImage } from "@/ai/flows/generate-social-post-image";
import { generateSocialPostText } from "@/ai/flows/generate-social-post-text";
import { generateAutoReply } from "@/ai/flows/generate-auto-reply";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const offerSchema = z.object({
  businessType: z.string(),
  season: z.string(),
});

export async function generateOfferAction(prevState: any, formData: FormData) {
  const validatedFields = offerSchema.safeParse({
    businessType: formData.get("businessType"),
    season: formData.get("season"),
  });

  if (!validatedFields.success) {
    return { error: "Invalid fields." };
  }

  try {
    const result = await generateMarketingOffer(validatedFields.data);
    revalidatePath("/promotions");
    return { data: result, error: null };
  } catch (error) {
    return { data: null, error: "Failed to generate offer. Please try again." };
  }
}

const voiceSchema = z.object({
    voiceRecordingDataUri: z.string(),
    businessType: z.string(),
    seasonalContext: z.string(),
});

export async function generateVoiceCampaignAction(prevState: any, formData: FormData) {
    const validatedFields = voiceSchema.safeParse({
        voiceRecordingDataUri: formData.get("voiceRecordingDataUri"),
        businessType: formData.get("businessType"),
        seasonalContext: formData.get("seasonalContext"),
    });

    if (!validatedFields.success) {
        return { error: "Invalid fields." };
    }

    try {
        const result = await convertVoiceToMarketingText(validatedFields.data);
        revalidatePath("/messaging");
        return { data: result, error: null };
    } catch (error) {
        return { data: null, error: "Failed to generate campaign. Please try again." };
    }
}

const offlineTextSchema = z.object({
    format: z.string(),
    businessType: z.string(),
    offerDetails: z.string(),
    season: z.string(),
});

export async function generateOfflineTextAction(prevState: any, formData: FormData) {
    const validatedFields = offlineTextSchema.safeParse({
        format: formData.get("format"),
        businessType: formData.get("businessType"),
        offerDetails: formData.get("offerDetails"),
        season: formData.get("season"),
    });
    
    if (!validatedFields.success) {
        return { error: "Invalid fields." };
    }

    try {
        const result = await generateOfflineMarketingText(validatedFields.data);
        revalidatePath("/strategy");
        return { data: result, error: null };
    } catch (error) {
        return { data: null, error: "Failed to generate text. Please try again." };
    }
}

const messagingSchema = z.object({
    businessType: z.string(),
    newCustomerCount: z.coerce.number(),
    repeatCustomerCount: z.coerce.number(),
    lostCustomerCount: z.coerce.number(),
});

export async function suggestMessagingAction(prevState: any, formData: FormData) {
    const validatedFields = messagingSchema.safeParse({
        businessType: formData.get("businessType"),
        newCustomerCount: formData.get("newCustomerCount"),
        repeatCustomerCount: formData.get("repeatCustomerCount"),
        lostCustomerCount: formData.get("lostCustomerCount"),
    });
    
    if (!validatedFields.success) {
        return { error: "Invalid fields." };
    }

    try {
        const result = await suggestMessaging(validatedFields.data);
        revalidatePath("/messaging");
        return { data: result, error: null };
    } catch (error) {
        return { data: null, error: "Failed to generate messaging. Please try again." };
    }
}


const pricingSchema = z.object({
    businessType: z.string(),
    productOrService: z.string(),
    localMarketConditions: z.string(),
    currentPrice: z.coerce.number(),
    desiredProfitMargin: z.coerce.number(),
});

export async function suggestPricingAction(prevState: any, formData: FormData) {
    const validatedFields = pricingSchema.safeParse({
        businessType: formData.get("businessType"),
        productOrService: formData.get("productOrService"),
        localMarketConditions: formData.get("localMarketConditions"),
        currentPrice: formData.get("currentPrice"),
        desiredProfitMargin: formData.get("desiredProfitMargin"),
    });

    if (!validatedFields.success) {
        return { error: "Invalid fields." };
    }
    
    try {
        const result = await suggestCompetitivePricing(validatedFields.data);
        revalidatePath("/strategy");
        return { data: result, error: null };
    } catch (error) {
        return { data: null, error: "Failed to suggest price. Please try again." };
    }
}

const socialPostSchema = z.object({
  details: z.string().min(1, { message: "Details cannot be empty." }),
  platform: z.string(),
});

export async function generateSocialImageAction(prevState: any, formData: FormData) {
  const validatedFields = socialPostSchema.safeParse({
    details: formData.get("details"),
    platform: formData.get("platform"),
  });

  if (!validatedFields.success) {
    return { error: "Please enter some details for your post." };
  }

  try {
    const result = await generateSocialPostImage(validatedFields.data);
    revalidatePath("/social");
    return { data: result, error: null };
  } catch (error) {
    return { data: null, error: "Failed to generate image. Please try again." };
  }
}

export async function generateSocialTextAction(prevState: any, formData: FormData) {
  const validatedFields = socialPostSchema.safeParse({
    details: formData.get("details"),
    platform: formData.get("platform"),
  });

  if (!validatedFields.success) {
    return { error: "Please enter some details for your post." };
  }

  try {
    const result = await generateSocialPostText(validatedFields.data);
    revalidatePath("/social");
    return { data: result, error: null };
  } catch (error) {
    return { data: null, error: "Failed to generate messages. Please try again." };
  }
}

const autoReplySchema = z.object({
    businessType: z.string(),
    queryContext: z.string(),
});

export async function generateAutoReplyAction(prevState: any, formData: FormData) {
    const validatedFields = autoReplySchema.safeParse({
        businessType: formData.get("businessType"),
        queryContext: formData.get("queryContext"),
    });

    if (!validatedFields.success) {
        return { error: "Invalid fields." };
    }

    try {
        const result = await generateAutoReply(validatedFields.data);
        revalidatePath("/messaging");
        return { data: result, error: null };
    } catch (error) {
        return { data: null, error: "Failed to generate auto-reply. Please try again." };
    }
}
