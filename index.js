   // Monstrando aqui não só oque foi aprendido até esse dessafio, mas oque aprendi além dele com os outros conteudos,
   // oque me ajudou muito na hora de fazer foi ter ido mais além nas aulas .
   // e entender melhor como montar, afinal não é facil esse negócio de javascript kkkk.



          const herois = [
            { nome: "Aragorn", xp: 7200 },
            { nome: "Gandalf", xp: 9500 },
            { nome: "Legolas", xp: 4800 },
            { nome: "Frodo", xp: 1500 }
        ];

       
        const tbody = document.getElementById("tabelaHerois");
        herois.forEach(h => {
            const tr = document.createElement("tr");
            tr.innerHTML = `<td>${h.nome}</td><td>${h.xp}</td>`;
            tbody.appendChild(tr);
        });

  
        function determinarNivelClasse(xp) {
            let level = "", clase = "";
            if (xp < 2000){
                level = 'Ferro'; clase = 'Hobbit';
            } else if (xp <= 5000){
                level = 'Prata'; clase = 'Elfo';
            } else if (xp <= 8000){
                level = 'Platina'; clase = 'Humano';
            }else if (xp <= 10000){
                level = 'Imortal'; clase = 'Mago';
            } else {
                level = 'Radiante'; clase = 'Mago das Trevas';
            }
            return { level, clase };
        }

        function classificarHeroi() {
            const nome = document.getElementById("nome").value;
            const xp = Number(document.getElementById("xp").value);
            if(!nome || isNaN(xp)) return alert("Digite nome e XP válidos");
            const { level, clase } = determinarNivelClasse(xp);
            document.getElementById("resultado").textContent = 
                `O Herói de nome ${nome} está no nível de ${level} e classe ${clase}`;
        }