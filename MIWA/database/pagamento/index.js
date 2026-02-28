const requests = require("./utils/requests.js");
const fs = require("fs");
const moment = require("moment-timezone"); // Certifique-se de que moment-timezone está instalado
const dataMP = JSON.parse(fs.readFileSync(`./configs/mercado pago.json`));

class payment {
  constructor(access_token) {
    this.access_token = "Bearer " + access_token;
    this.user_id = null;
    this.payment_id = null;
    this.user_name = null;
    this.value = null;
  }

  async expire_date(time) {
    const date = new Date();
    date.setMinutes(date.getMinutes() + 30);
    const sum_time = time * 60;
    const max_time = new Date(
      date.getTime() + sum_time - date.getTimezoneOffset() * 60000
    );
    return max_time.toISOString().slice(0, -1) + "-10:00";
  }

  async create_payment(value, time = 30) {
    this.expire = await this.expire_date(time);
    // Gera o X-Idempotency-Key no formato DDMMYYHHmmss usando moment
    const date = moment.tz('America/Sao_Paulo').format('DDMMYY');
    const timeFormatted = moment.tz('America/Sao_Paulo').format('HHmmss');
    const idempotencyKey = `${date}${timeFormatted}`; // Exemplo: 120625163512

    try {
      this.response = await requests.requests({
        method: "POST",
        uri: "https://api.mercadopago.com/v1/payments",
        headers: {
          Authorization: this.access_token,
          'X-Idempotency-Key': idempotencyKey
        },
        json: {
          transaction_amount: parseFloat(value),
          description: "BLACK SYSTEM OFC",
          payment_method_id: "pix",
          payer: {
            email: dataMP.email,
            identification: { type: dataMP.cpf, number: dataMP.telefone },
            address: {},
          },
          date_of_expiration: this.expire,
        },
      });

      this.payment = this.response.res.body;
      if (this.payment.id) {
        this.payment_id = this.payment.id.toString();
        return {
          payment_id: this.payment_id,
          copy_paste: this.payment.point_of_interaction.transaction_data.qr_code,
          qr_code: this.payment.point_of_interaction.transaction_data.qr_code_base64,
        };
      } else {
        console.error("Erro ao obter o ID do pagamento");
        return null;
      }
    } catch (error) {
      console.error("Erro ao criar pagamento:", error.message, error.stack);
      return null;
    }
  }

  async check_payment() {
    try {
      this.response = await requests.requests({
        method: "GET",
        uri: `https://api.mercadopago.com/v1/payments/${this.payment_id}`,
        headers: {
          Authorization: this.access_token
        }
      });
      this.get_pay = JSON.parse(this.response.res.body);
      return { status: this.get_pay.status };
    } catch (error) {
      console.error("Erro ao verificar pagamento:", error.message, error.stack);
      return null;
    }
  }
}

module.exports = { payment };