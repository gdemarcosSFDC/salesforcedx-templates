export default async function (fastify, _opts) {
  // Add your routes here. Every route registered this way automatically gets
  // the Salesforce preHandler from ../plugins/heroku-applink.js, which
  // decodes the invoking org's context onto request.sdk. For example:
  //
  // fastify.get('/hello', async function (request, _reply) {
  //   const { context, logger } = request.sdk;
  //   const org = context.org;
  //
  //   logger.info(`GET /hello for org ${org.id}`);
  //   // Call Salesforce with a client such as jsforce, using org.domainUrl
  //   // and context.credentials.accessToken.
  //   return { orgId: org.id, username: context.user.username };
  // });
}
