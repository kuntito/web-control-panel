/**
 * standard return type for actions that provide user feedback.
 * use for any operation where success/failure needs to be communicated via toast or UI.
 *
 * @property succeeds - indicates if action completed successfully
 * @property message - user-facing description of result (shown in toast)
 */
export type ActionResult = {
    actionSucceeds: boolean;
    message: string;
};

export type ActionFunction = () => ActionResult | Promise<ActionResult>;
