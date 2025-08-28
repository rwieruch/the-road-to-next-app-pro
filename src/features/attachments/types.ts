import { AttachmentEntity, Prisma } from "@prisma/client";
import { z } from "zod";

type AttachmentSubjectTicket = Prisma.TicketGetPayload<{
  select: {
    id: true;
    organizationId: true;
    userId: true;
  };
}>;

type AttachmentSubjectComment = Prisma.CommentGetPayload<{
  include: {
    ticket: {
      select: {
        id: true;
        organizationId: true;
      };
    };
  };
}>;

export type AttachmentSubject =
  | AttachmentSubjectTicket
  | AttachmentSubjectComment;

export const isTicket = (
  subject: AttachmentSubject
): subject is AttachmentSubjectTicket => {
  return "organizationId" in subject;
};

export const isComment = (
  subject: AttachmentSubject
): subject is AttachmentSubjectComment => {
  return "ticket" in subject;
};

export const AttachmentSubjectSchema = z.discriminatedUnion("entity", [
  z.object({
    entity: z.literal(AttachmentEntity.TICKET),
    ticketId: z.string(),
    commentId: z.undefined(),
  }),
  z.object({
    entity: z.literal(AttachmentEntity.COMMENT),
    commentId: z.string(),
    ticketId: z.undefined(),
  }),
]);

export type AttachmentData = z.TypeOf<typeof AttachmentSubjectSchema>;
