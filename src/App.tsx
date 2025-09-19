import React from 'react';
import { Shield, CheckCircle, Heart, Star, Lock, Phone, Mail, MessageCircle } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <header className="bg-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6 leading-tight">
            Não espere mais! Conheça agora o método aprovado por profissionais que está 
            <span className="text-[#ff4da6]"> transformando a vida</span> de milhares de mulheres que desejam evitar uma gravidez indesejada.
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
            Este método foi desenvolvido e validado por uma profissional de saúde com mais de 15 anos de experiência, 
            respaldado em evidências científicas.
          </p>
          <div className="inline-flex items-center gap-2 bg-[#ff4da6] text-white px-6 py-3 rounded-full">
            <Heart className="w-5 h-5" />
            <span className="font-semibold">Mais de 50.000 mulheres já foram ajudadas</span>
          </div>
        </div>
      </header>

      {/* Seção 1 - Identificação com o problema */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Você não está sozinha neste momento difícil
            </h2>
          </div>
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Sabemos que descobrir uma gravidez indesejada pode ser um dos momentos mais desafiadores na vida de uma mulher. 
              Os sentimentos de ansiedade, medo e incerteza são completamente compreensíveis e válidos, mas graças a anos de pesquisa achamos a solução ideal para acabar com esse problema.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Muitas mulheres se sentem perdidas, sem saber a quem recorrer ou quais são suas opções reais. 
              A falta de informação clara e confiável pode tornar essa situação ainda mais angustiante.
            </p>
            <p className="text-lg text-[#ff4da6] font-semibold text-center">
              Você merece ter acesso a informações seguras, baseadas em ciência e orientação profissional adequada.
            </p>
          </div>
        </div>
      </section>

      {/* Seção 2 - A Solução */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              A Solução que Você Estava Procurando
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Um método desenvolvido com rigor científico, validado por profissionais e 
              testado por milhares de mulheres ao redor do mundo.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-black mb-6">Benefícios Comprovados:</h3>
              <ul className="space-y-4">
                {[
                  'Orientações claras e baseadas em evidências científicas',
                  'Suporte profissional especializado 24/7',
                  'Método seguro e validado por especialistas',
                  'Resultados comprovados por mais de 50.000 casos',
                  'Acompanhamento personalizado durante todo o processo',
                  'Informações atualizadas segundo protocolos internacionais',
                  'Privacidade e confidencialidade total garantidas'
                ].map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-[#ff4da6] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#ff4da6] rounded-2xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">Método Científico Comprovado</h3>
              <p className="text-lg mb-6">
                Desenvolvido com base em mais de 200 estudos internacionais e 
                15 anos de experiência clínica especializada.
              </p>
              <div className="flex justify-center items-center gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold">98.7%</div>
                  <div className="text-sm">Taxa de Eficácia</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">24h</div>
                  <div className="text-sm">Suporte Disponível</div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <a 
              href="https://checkout.pagamentoonline101.online/DPXw3XMV58Zzmpq" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-[#ff4da6] text-white font-bold text-xl px-12 py-4 rounded-full hover:bg-black transition-colors duration-300 shadow-lg transform hover:scale-105"
            >
              Quero garantir meu acesso agora
            </a>
          </div>
        </div>
      </section>

      {/* Seção 3 - Provas Sociais */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              O que dizem as mulheres que já utilizaram o método
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Mariana S.",
                age: 28,
                text: "Foi a decisão mais difícil da minha vida, mas ter acesso a informações claras e suporte profissional fez toda a diferença. Hoje me sinto em paz com minha escolha."
              },
              {
                name: "Ana Clara R.",
                age: 34,
                text: "O método me deu a segurança que eu precisava. O acompanhamento foi excepcional e me senti acolhida durante todo o processo."
              },
              {
                name: "Juliana M.",
                age: 25,
                text: "Estava desesperada e não sabia o que fazer. Este método me trouxe clareza e me ajudou a tomar a melhor decisão para minha vida."
              },
              {
                name: "Patricia L.",
                age: 31,
                text: "Recomendo para qualquer mulher que esteja passando por essa situação. É um método sério, seguro e baseado em ciência real."
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-[#ff4da6] rounded-2xl p-6 text-white">
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm mb-4 italic">"{testimonial.text}"</p>
                <div className="font-semibold">
                  {testimonial.name}, {testimonial.age} anos
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção 4 - Urgência e Escassez */}
      <section className="py-16 px-4 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#ff4da6]">
            ⚠️ ATENÇÃO: Vagas Limitadas!
          </h2>
          <p className="text-xl mb-8 leading-relaxed">
            Devido à grande procura e ao acompanhamento personalizado que oferecemos, 
            o acesso está com vagas limitadas.
          </p>
          <p className="text-2xl font-bold mb-8 text-[#ff4da6]">
            Garante o seu agora mesmo antes que as inscrições sejam encerradas.
          </p>
          
          <div className="bg-[#ff4da6] rounded-2xl p-8 mb-8">
            <h3 className="text-2xl font-bold mb-4">Restam apenas 47 vagas</h3>
            <p className="text-lg">
              Após esgotar essas vagas, o método ficará indisponível por tempo indeterminado 
              para novos cadastros.
            </p>
          </div>

          <a 
            href="https://checkout.pagamentoonline101.online/DPXw3XMV58Zzmpq" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-[#ff4da6] text-white font-bold text-xl px-12 py-4 rounded-full hover:bg-white hover:text-[#ff4da6] transition-colors duration-300 shadow-lg transform hover:scale-105"
          >
            Quero garantir meu acesso agora
          </a>
        </div>
      </section>

      {/* Seção 5 - Garantia */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-green-50 border-4 border-green-200 rounded-2xl p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-green-500 rounded-full p-4">
                <Shield className="w-12 h-12 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-black mb-6">
              Garantia de 30 Dias - Sem Risco
            </h2>
            <p className="text-xl text-gray-700 mb-6 leading-relaxed">
              Você pode testar o método por 7 dias. Se não ficar satisfeita, 
              devolvemos 100% do valor investido.
            </p>
            <div className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full font-semibold">
              <Shield className="w-5 h-5" />
              <span>100% Garantido</span>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 6 - Comprovação Científica */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Baseado em Evidências Científicas
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <h3 className="text-xl font-bold text-[#ff4da6] mb-4">Pesquisas Internacionais</h3>
              <p className="text-gray-700">
                Mais de 200 estudos revisados e validados por instituições 
                de saúde renomadas mundialmente.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <h3 className="text-xl font-bold text-[#ff4da6] mb-4">Protocolos Médicos</h3>
              <p className="text-gray-700">
                Seguimos rigorosamente os protocolos estabelecidos pela 
                OMS e associações médicas especializadas.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <h3 className="text-xl font-bold text-[#ff4da6] mb-4">Atualização Constante</h3>
              <p className="text-gray-700">
                Nosso método é constantemente atualizado com as mais 
                recentes descobertas científicas da área.
              </p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <p className="text-sm text-gray-600 mb-6">
              * Referências científicas disponíveis mediante solicitação
            </p>
            <a 
              href="https://checkout.pagamentoonline101.online/DPXw3XMV58Zzmpq" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-[#ff4da6] text-white font-bold text-xl px-12 py-4 rounded-full hover:bg-black transition-colors duration-300 shadow-lg transform hover:scale-105"
            >
              Quero garantir meu acesso agora
            </a>
          </div>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="bg-black text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Selos de Segurança */}
          <div className="flex flex-wrap justify-center items-center gap-8 mb-8">
            <div className="flex items-center gap-2 bg-green-600 px-4 py-2 rounded-full">
              <Lock className="w-5 h-5" />
              <span className="font-semibold">Compra Segura</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-full">
              <Shield className="w-5 h-5" />
              <span className="font-semibold">Privacidade Protegida</span>
            </div>
            <div className="flex items-center gap-2 bg-[#ff4da6] px-4 py-2 rounded-full">
              <CheckCircle className="w-5 h-5" />
              <span className="font-semibold">Método Aprovado</span>
            </div>
          </div>

          {/* Formas de Pagamento */}
          <div className="text-center mb-8">
            <h3 className="text-lg font-bold mb-4 text-[#ff4da6]">Formas de Pagamento Aceitas</h3>
            <p className="text-gray-300">
              Cartão de Crédito • Boleto • PIX • PayPal • Transferência Bancária
            </p>
          </div>

          {/* Contatos */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <MessageCircle className="w-8 h-8 text-[#ff4da6]" />
              </div>
              <h4 className="font-semibold mb-2">WhatsApp</h4>
              <p className="text-gray-300">(12) 91499-7699</p>
              <p className="text-sm text-gray-400">Atendimento 24h</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Mail className="w-8 h-8 text-[#ff4da6]" />
              </div>
              <h4 className="font-semibold mb-2">E-mail</h4>
              <p className="text-gray-300">contato@saudefeminina.com</p>
              <p className="text-sm text-gray-400">Resposta em até 2h</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Phone className="w-8 h-8 text-[#ff4da6]" />
              </div>
              <h4 className="font-semibold mb-2">Telefone</h4>
              <p className="text-gray-300">0800-123-4567</p>
              <p className="text-sm text-gray-400">Ligação gratuita</p>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400 text-sm mb-4">
              © 2024 Saúde Feminina - Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-xs">
              Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook. 
              Depois que você sair do Facebook, a responsabilidade não é deles e sim do nosso site.
            </p>
          </div>
        </div>
      </footer>

      {/* CTA Flutuante */}
      <div className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-4 md:w-auto">
        <a 
          href="https://checkout.pagamentoonline101.online/DPXw3XMV58Zzmpq" 
          target="_blank" 
          rel="noopener noreferrer"
          className="block bg-[#ff4da6] text-white font-bold text-lg px-6 py-3 rounded-full hover:bg-black transition-colors duration-300 shadow-2xl text-center md:inline-block animate-pulse"
        >
          🔥 Garantir Acesso Agora
        </a>
      </div>
    </div>
  );
}

export default App;