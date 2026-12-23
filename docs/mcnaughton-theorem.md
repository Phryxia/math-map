# McNaughton 정리

# 개요

**McNaughton 정리(McNaughton's theorem)** 는 비결정적 [Büchi 오토마타](buchi-automata.md)가 인식하는 무한 문자열의 언어를, 판정 조건만 바꾼 결정적 오토마타로 인식할 수 있다는 정리다. $a$ 가 유한 번만 나오는 문자열의 언어는 마지막 $a$ 를 추측하는 비결정적 기계로는 인식되지만 결정적 Büchi 오토마타로는 인식되지 않는다. McNaughton 정리는 실행에 무한히 자주 나오는 상태들의 집합 전체를 보고 받아들일지 정하면 결정적 기계로 충분하다는 것을 보이고, 이 결정적 기계가 여집합 구성과 게임 풀이에 쓰인다.

# 직관

Büchi 오토마타 문서의 예에서, $\Sigma=\lbrace a,b\rbrace$ 위에서 $a$ 가 유한 번만 나오는 문자열의 언어는 비결정적 기계가 마지막 $a$ 의 자리를 추측해 인식한다. 그 문서의 결정적 판본의 약함 절은 어떤 결정적 Büchi 오토마타도 이 언어를 인식하지 못함을 보인다.

결정적 기계를 상태 둘로 만든다. 상태 $q_a$ 와 $q_b$ 는 마지막으로 읽은 글자를 적고, 글자 $a$ 를 읽으면 $q_a$ 로, $b$ 를 읽으면 $q_b$ 로 간다. 실행에 무한히 자주 나오는 상태의 집합은 문자열에 무한히 자주 나오는 글자의 집합과 같다.

$a$ 가 유한 번만 나오는 것은 무한히 나오는 상태의 집합이 정확히 $\lbrace q_b\rbrace$ 인 것과 같다. Büchi 의 조건은 "이 상태들 가운데 하나가 무한 번" 만 말할 수 있어 상태 $q_a$ 가 유한 번만 나온다는 조건을 적지 못한다. 무한히 나오는 상태의 집합 자체를 보고 받아들이면 이 언어가 결정적으로 인식된다.

# 정의

## 결정적 ω 오토마타

**결정적 ω 오토마타(deterministic ω-automaton)** 는 유한 상태 집합 $Q$, 알파벳 $\Sigma$, 전이 함수 $\delta:Q\times\Sigma\to Q$, 시작 상태 $q_0$, 판정 조건으로 이루어진다. 무한 문자열 $w$ 위의 실행은 $\rho_0=q_0$, $\rho_{i+1}=\delta(\rho_i,w_i)$ 로 정해지는 하나뿐인 상태열이고, $\mathrm{Inf}(\rho)$ 는 거기 무한히 자주 나오는 상태의 집합이다.

직관 절의 기계는 $Q=\lbrace q_a,q_b\rbrace$, $\delta(q,a)=q_a$, $\delta(q,b)=q_b$ 다.

## 판정 조건

- **Muller 조건(Muller condition)** 은 $Q$ 의 부분집합들의 모임 $\mathcal F$ 이고, $\mathrm{Inf}(\rho)\in\mathcal F$ 이면 받아들인다. 직관 절의 언어는 $\mathcal F=\lbrace\lbrace q_b\rbrace\rbrace$ 다.
- **Rabin 조건(Rabin condition)** 은 쌍 $(E_1,F_1),\dots,(E_k,F_k)$ 의 목록이고, 어떤 $i$ 에서 $\mathrm{Inf}(\rho)\cap E_i=\emptyset$ 이고 $\mathrm{Inf}(\rho)\cap F_i\ne\emptyset$ 이면 받아들인다. 직관 절의 언어는 쌍 $(\lbrace q_a\rbrace,\lbrace q_b\rbrace)$ 하나다.
- **패리티 조건(parity condition)** 은 함수 $\Omega:Q\to\mathbb N$ 이고, $\mathrm{Inf}(\rho)$ 의 우선순위 가운데 가장 큰 것이 짝수이면 받아들인다. 직관 절의 언어는 $\Omega(q_a)=1$, $\Omega(q_b)=0$ 이다.

# 성질

## McNaughton 정리

Büchi 오토마타가 인식하는 언어는 결정적 Muller 오토마타로 인식된다.[^1] 결정적 Muller 오토마타가 인식하는 언어는 비결정적 Büchi 오토마타로 인식되므로, 둘이 인식하는 언어는 ω-정규언어로 같다.

결정적 Rabin 오토마타와 결정적 패리티 오토마타도 같은 언어를 인식한다. 짝수 $2j$ 마다 $F_j=\lbrace q:\Omega(q)=2j\rbrace$, $E_j=\lbrace q:\Omega(q)\gt 2j\rbrace$ 로 두면 패리티 조건은 쌍 $(E_j,F_j)$ 들의 Rabin 조건과 같다. 거꾸로 Rabin 이나 Muller 조건은 지난 상태의 순서를 기억하는 상태를 덧붙여 패리티 조건으로 바꾼다.

## Safra 구성

상태가 $n$ 개인 Büchi 오토마타에서 상태가 $2^{O(n\log n)}$ 개인 결정적 Rabin 오토마타를 만든다.[^2] 부분집합 구성은 지금 있을 수 있는 상태의 집합만 기억해 어느 실행이 수용 상태를 지났는지 잃는다. Safra 는 수용 상태를 지난 실행들의 부분집합을 자식으로 다는 나무를 상태로 써서 이 정보를 보존했다.

Piterman 은 Safra 의 나무에 생성 순서를 붙여 결정적 패리티 오토마타를 직접 얻었다.[^3] 결정적 패리티 오토마타가 [패리티 게임](parity-games.md)으로 가는 구성에 바로 쓰이므로 합성 절차의 표준 단계가 되었다.

## 여집합

결정적 패리티 오토마타는 모든 우선순위에 $1$ 을 더하면 여집합을 인식한다. 실행이 하나뿐이므로 받아들이지 않는 문자열이 정확히 새 조건을 만족한다. 그래서 McNaughton 정리와 Safra 구성은 Büchi 오토마타의 여집합 구성을 하나 더 준다.

# 활용

- [Büchi–Landweber 정리](buchi-landweber-theorem.md). 요구를 결정적 패리티 오토마타로 바꾸어야 환경의 입력을 받는 대로 상태를 하나씩 따라갈 수 있고, 그 상태 위의 패리티 게임이 합성 문제가 된다.
- 언어 포함 판정. $L(\mathcal A)\subseteq L(\mathcal B)$ 는 $L(\mathcal A)$ 와 $\mathcal B$ 의 여집합의 교집합이 비었는지로 판정하고, 여집합에 결정화를 쓴다.
- 확률 모델 검사. [Markov 연쇄](markov-chains.md)가 ω-정규 성질을 만족할 확률은 결정적 오토마타와 Markov 연쇄의 곱에서 계산한다. 오토마타가 결정적이어야 곱이 다시 Markov 연쇄가 된다.

[^1]: R. McNaughton, "Testing and generating infinite sequences by a finite automaton", Information and Control 9 (1966), 521–530.

[^2]: S. Safra, "On the complexity of ω-automata", Proceedings of the 29th Annual Symposium on Foundations of Computer Science (1988), 319–327.

[^3]: N. Piterman, "From nondeterministic Büchi and Streett automata to deterministic parity automata", Logical Methods in Computer Science 3 (2007), 3:5.

# 연관 문서

## 선수지식

- [Büchi 오토마타](buchi-automata.md)

## 더 알아보기

- [Büchi–Landweber 정리](buchi-landweber-theorem.md)

#computation #logic
