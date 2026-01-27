export const generateAdminEmail = (data) => {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { padding: 20px; border: 1px solid #eee; border-radius: 8px; max-width: 600px; margin: 0 auto; }
            .header { background: #6A00FF; color: white; padding: 15px; border-radius: 8px 8px 0 0; }
            .content { padding: 20px; }
            .label { font-weight: bold; color: #666; font-size: 0.9em; text-transform: uppercase; margin-top: 15px; }
            .value { margin-bottom: 5px; font-size: 1.1em; }
            .highlight { color: #6A00FF; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2 style="margin:0;">New Business Inquiry</h2>
            </div>
            <div class="content">
              <p>You have received a new high-intent lead from the Business Page.</p>
              
              <div class="label">Problem Category</div>
              <div class="value highlight">${data.problem}</div>
              
              ${data.otherProblem ? `
                <div class="label">Custom Description</div>
                <div class="value">${data.otherProblem}</div>
              ` : ''}
              
              <div class="label">Name</div>
              <div class="value">${data.name}</div>
              
              <div class="label">Contact Info</div>
              <div class="value">${data.contact}</div>
              
              <div class="label">Preferred Method</div>
              <div class="value">${data.method || 'Not specified'}</div>
              
              <div style="margin-top: 30px; font-size: 0.8em; color: #999;">
                Sent from harshagarwal.dev/business
              </div>
            </div>
          </div>
        </body>
      </html>
    `;
  };
  
  export const generateCustomerEmail = (name) => {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #222; }
            .container { padding: 40px 20px; max-width: 600px; margin: 0 auto; background: #fff; }
            .logo { font-size: 24px; font-weight: bold; margin-bottom: 30px; color: #111; text-decoration: none; display: inline-block; }
            .logo span { color: #6A00FF; }
            .greeting { font-size: 20px; margin-bottom: 20px; }
            .message { color: #444; margin-bottom: 30px; }
            .signature { margin-top: 40px; border-top: 1px solid #eee; padding-top: 20px; color: #666; font-size: 0.9em; }
            .contact-link { color: #6A00FF; text-decoration: none; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="logo">Harsh<span>Agarwal</span></div>
            
            <div class="greeting">Hi ${name},</div>
            
            <div class="message">
              <p>Thanks for sharing your challenge with me. I’ve received your inquiry and will review it personally.</p>
              <p>I focus on simple, effective solutions, so my goal is to understand if I can genuinely help you solve this problem before we commit to anything.</p>
              <p>You can expect to hear from me shortly to discuss a potential "Plan of Action".</p>
            </div>
            
            <div class="signature">
              <p>Best regards,<br>
              <strong>Harsh Agarwal</strong><br>
              Automation AI Engineer<br>
              <a href="mailto:${process.env.ADMIN_EMAIL}" class="contact-link">${process.env.ADMIN_EMAIL}</a>
              </p>
            </div>
          </div>
        </body>
      </html>
    `;
  };
