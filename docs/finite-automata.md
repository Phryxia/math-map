# 유한 오토마타

# 개요

**유한 오토마타(finite automaton)** 는 기억 용량이 상수인 계산 모델이다. 글자를 하나씩 읽으며 "ab" 가 들어 있는지 판정할 때, 읽은 글자를 모두 기억할 필요 없이 "아직 못 찾음", "방금 a 를 읽음", "찾음" 세 가지만 기억하면 된다. 유한 오토마타는 이렇게 몇 가지 상태와 글자마다의 상태 전이만으로 판정 절차를 적고, 어떤 문제가 이런 절차로 풀리는지를 정한다.

# 직관

이진수를 최상위 비트부터 읽어 3의 배수인지 판정한다. 읽은 값을 전부 기억하지 않고 3으로 나눈 나머지만 들고 간다. 비트 $b$ 를 읽으면 나머지는 $r\mapsto(2r+b)\bmod 3$ 으로 바뀌므로, 나머지가 $k$ 인 상태를 $r_k$ 라 하면 상태 세 개로 어떤 길이의 입력도 처리한다.

```mermaid
stateDiagram-v2
  direction LR
  [*] --> r0
  r0 --> r0 : 0
  r0 --> r1 : 1
  r1 --> r2 : 0
  r1 --> r0 : 1
  r2 --> r1 : 0
  r2 --> r2 : 1
  r0 --> [*]
```

$\lbrace 0^n1^n\rbrace$ 에서는 이런 요약이 없다. 0을 읽는 동안 그 개수를 들고 가야 뒤에 오는 1의 개수와 맞출 수 있고, 그 개수는 입력이 길어지면 얼마든지 커진다. 어떤 언어를 유한 오토마타가 인식하는지는 접두사를 유한 개의 범주로 요약할 수 있는지로 갈린다.

# 정의

## DFA

**결정적 유한 오토마타(deterministic finite automaton, DFA)** 는 다섯 쌍

$$
M = (Q,\thinspace \Sigma,\thinspace \delta,\thinspace q_0,\thinspace F)
$$

이다. $Q$ 는 유한 상태 집합, $\Sigma$ 는 유한 알파벳, $\delta : Q \times \Sigma \to Q$ 는 전이함수(transition function), $q_0 \in Q$ 는 시작 상태, $F \subseteq Q$ 는 수용 상태(accepting state) 집합이다. 직관 절의 기계는 $Q=\lbrace r_0,r_1,r_2\rbrace$, $\Sigma=\lbrace 0,1\rbrace$, $\delta(r_k,b)=r_{(2k+b)\bmod 3}$, $q_0=r_0$, $F=\lbrace r_0\rbrace$ 이다.

전이함수를 문자열로 확장한다. 빈 문자열 $\varepsilon$ 과 $a \in \Sigma$ 에 대해

$$
\hat\delta(q, \varepsilon) = q, \qquad \hat\delta(q, wa) = \delta\negthinspace\left(\hat\delta(q, w),\thinspace a\right).
$$

$M$ 이 인식하는 언어는 $L(M) = \lbrace w \in \Sigma^\ast : \hat\delta(q_0, w) \in F\rbrace$ 이다. 어떤 DFA 가 인식하는 언어를 **정규언어(regular language)** 라 한다. 직관 절의 기계에서 $110$ 은 $r_0\to r_1\to r_0\to r_0$ 으로 수용되고, $L(M)$ 은 $3$ 의 배수의 이진 표기 전체다.

## NFA

**비결정적 유한 오토마타(nondeterministic finite automaton, NFA)** 는 전이가 집합값인 유한 오토마타다. $\delta : Q \times (\Sigma \cup \lbrace\varepsilon\rbrace) \to \mathcal P(Q)$ 이고, $w$ 를 수용한다는 것은 $w$ 를 따라가는 실행 경로 가운데 수용 상태에서 끝나는 것이 하나라도 있다는 뜻이다.

개요의 "ab 가 들어 있다" 는 상태 $s_0,s_1,s_2$ 의 NFA 로 인식된다. $s_0$ 은 $a,b$ 에서 $s_0$ 으로 가고 $a$ 에서 $s_1$ 로도 가며, $s_1$ 은 $b$ 에서 $s_2$ 로 가고, 수용 상태 $s_2$ 는 $a,b$ 에서 $s_2$ 에 머문다. $bab$ 를 읽을 때 $s_0,s_0,s_1,s_2$ 의 경로가 수용 상태에서 끝난다.

$\varepsilon$ 전이는 입력을 소비하지 않고 상태를 옮긴다. 상태 집합 $S$ 의 $\varepsilon$ 폐포($\varepsilon$-closure) $E(S)$ 는 $S$ 에서 $\varepsilon$ 전이만으로 도달 가능한 상태 전체다.

## 정규 표현식

**정규 표현식(regular expression)** 은 다음 규칙으로 귀납적으로 정의된다. $\emptyset$ 과 $\varepsilon$ 과 $a \in \Sigma$ 는 정규 표현식이고, $R_1$ 과 $R_2$ 가 정규 표현식이면 합집합 $R_1 + R_2$ 와 접합 $R_1 R_2$ 와 Kleene 스타 $R_1^\ast$ 도 그렇다. 각 표현식이 지시하는 언어는 연산의 이름대로다. 개요의 언어는 $(a+b)^\ast ab(a+b)^\ast$ 가 지시한다.

## Myhill–Nerode 동치관계

언어 $L \subseteq \Sigma^\ast$ 에 대해 문자열 위의 관계를 정의한다.

$$
x \equiv_L y \iff \forall z \in \Sigma^\ast,\ \left( xz \in L \iff yz \in L \right).
$$

이 관계는 [동치관계](equivalence-relations.md)다. 동치류의 개수를 $L$ 의 **지수(index)** 라 한다. 직관 절의 $3$ 의 배수 언어에서는 읽은 값을 $3$ 으로 나눈 나머지가 같은 두 문자열이 같은 동치류에 들어 지수가 $3$ 이다. $\lbrace 0^n1^n\rbrace$ 에서는 $i\ne j$ 일 때 $z=1^i$ 가 $0^i$ 와 $0^j$ 를 가르므로 $0,00,000,\dots$ 가 모두 다른 동치류에 들고 지수가 무한이다.

# 성질

## 부분집합 구성

모든 NFA $N = (Q, \Sigma, \delta, q_0, F)$ 에 대해 같은 언어를 인식하는 DFA 가 존재한다.

구성. $Q' = \mathcal P(Q)$ 와 시작 상태 $q_0' = E(\lbrace q_0\rbrace)$ 를 두고, 전이를

$$
\delta'(S, a) = E\negthinspace\left(\bigcup_{q \in S} \delta(q, a)\right),
$$

로 하고 수용 상태를 $F' = \lbrace S \subseteq Q : S \cap F \neq \emptyset\rbrace$ 으로 둔다. 문자열 길이에 대한 귀납법으로 $\hat\delta'(q_0', w)$ 가 " $N$ 이 $w$ 를 읽은 뒤 있을 수 있는 상태 전체"임을 보이면, 수용 조건이 일치한다.

상태 수는 최악의 경우 $2^n$ 까지 늘어나며, 이 지수적 증가가 실제로 불가피한 언어족이 존재한다(예: 끝에서 $n$ 번째 문자가 1인 문자열들). 비결정성은 인식하는 언어를 늘리지 않고 상태 수를 줄인다. 이 구성을 부분집합 구성(subset construction)이라 한다.

## Kleene 정리

Kleene 정리(Kleene's theorem)에 따르면 언어가 정규 표현식으로 기술되는 것과 어떤 유한 오토마타가 인식하는 것은 동치다.

증명의 요지. 표현식에서 오토마타로는 Thompson 구성(Thompson's construction)이다. 각 연산자마다 $\varepsilon$ 전이로 기계를 이어 붙이는 가젯을 쓰고, 표현식 크기에 선형인 NFA 를 얻는다. 반대 방향은 상태 제거(state elimination)다.

간선에 정규 표현식을 라벨로 허용한 일반화 오토마타에서 시작·끝이 아닌 상태를 하나씩 지우면서, 지워지는 상태를 지나는 경로를 $R_{\mathrm{in}} R_{\mathrm{loop}}^\ast R_{\mathrm{out}}$ 로 흡수한다. 상태가 둘만 남으면 그 간선의 라벨이 답이다.

## Myhill–Nerode 정리

Myhill–Nerode 정리(Myhill–Nerode theorem)에 따르면 $L$ 이 정규언어인 것과 $\equiv_L$ 의 지수가 유한한 것은 동치다. 이때 최소 DFA 의 상태 수는 정확히 그 지수이며, 최소 DFA 는 동형을 제외하고 유일하다.

증명의 요지. $L$ 이 DFA $M$ 으로 인식되면 $\hat\delta(q_0, x) = \hat\delta(q_0, y)$ 일 때 $x \equiv_L y$ 이므로 지수는 $M$ 의 상태 수 이하다. 역으로 지수가 유한하면 동치류를 상태로, $[x] \to [xa]$ 를 전이로, $[\varepsilon]$ 를 시작 상태로, $L$ 에 포함된 류들을 수용 상태로 삼아 DFA 를 만든다($x\equiv_L y$ 이면 $xa\equiv_L ya$ 이므로 전이가 잘 정의된다). 이 기계의 상태 수가 지수와 같고, 앞 부등식으로 최소다. 유일성은 임의의 최소 DFA 에서 도달 가능한 상태와 동치류 사이의 전단사를 확인하면 된다.

## Pumping lemma

$L$ 이 정규언어이면 어떤 $p \ge 1$ 이 존재하여, 길이가 $p$ 이상인 모든 $w \in L$ 을 $w = xyz$ 로 쪼갤 수 있다. 여기서 $y$ 는 비어 있지 않고, $xy$ 의 길이는 $p$ 이하이며, 모든 $i \ge 0$ 에 대해 $x y^i z \in L$ 이다.

증명의 요지. $p$ 를 DFA 의 상태 수로 잡는다. $w$ 의 처음 $p$ 개 문자를 읽는 동안 $p+1$ 개의 상태를 지나므로 [비둘기집 원리](pigeonhole-principle.md)로 같은 상태가 두 번 나온다. 그 사이의 부분 문자열이 $y$ 이고, 이 구간은 같은 상태로 돌아오는 루프이므로 몇 번을 돌든 최종 상태가 같다.

예로 $L = \lbrace 0^n 1^n : n \ge 0\rbrace$ 이 정규가 아님을 보인다. $p$ 가 주어졌다고 하고 $w = 0^p 1^p$ 를 잡는다. $xy$ 의 길이가 $p$ 이하이므로 $y$ 는 0으로만 이루어지고 비어 있지 않다.

그러면 $x y^2 z$ 는 0의 개수가 1의 개수보다 많아 $L$ 에 속하지 않는다. 모순. 같은 방식으로 $\lbrace ww : w \in \Sigma^\ast\rbrace$ 와 $\lbrace 0^{n^2}\rbrace$ 와 균형 잡힌 괄호 언어가 비정규임을 보인다.

pumping lemma 는 필요조건일 뿐 충분조건이 아니다. 조건을 만족하지만 정규가 아닌 언어가 존재하므로, "pumping 이 된다"는 사실만으로 정규성을 결론지을 수 없다. 정확한 판정 기준은 Myhill–Nerode 다. 실제로 비정규성을 보일 때도 서로 구분되는 접두사의 무한 족을 제시하는 편이 대개 더 짧다.

## 닫힘 성질과 결정 문제

정규언어 부류는 합집합, 접합, 스타, 여집합, 교집합, 뒤집기, 준동형과 그 역상에 대해 닫혀 있다. 여집합은 DFA 의 수용 상태를 뒤집으면 되고(NFA 로는 안 된다), 교집합은 곱 구성(두 DFA 를 동시에 돌리는 상태 쌍)으로 얻는다. 여집합과 합집합이 있으므로 정규언어는 [Boole 대수](boolean-algebras.md)의 구조를 이룬다.

다음 결정 문제는 모두 결정가능하다.

- 소속. 입력 길이에 선형, 상수 메모리.
- 공허성. 시작 상태에서 수용 상태로 가는 경로가 있는지 [그래프](graphs.md) 탐색으로 확인한다.
- 동치성. $L(A) = L(B)$ 는 대칭차 $(A \cap B^c) \cup (A^c \cap B)$ 의 공허성과 같다. 또는 최소화 후 동형 판정, 또는 Hopcroft–Karp 방식으로 상태 쌍을 합병하며 확인한다.
- 최소화. Hopcroft 알고리즘이 $O(n \log n)$ 에 최소 DFA 를 만든다. 구분 불가능한 상태들을 반복적으로 병합하는 과정이며, 결과는 Myhill–Nerode 동치류와 일치한다.

NFA 의 동치성·전체성 판정은 PSPACE(polynomial space)-완전이다. [NP-완전성](np-completeness.md)(nondeterministic polynomial time)의 정의에서 다항 시간을 다항 공간으로 바꾼 개념이다.

## 계산 모델 계층에서의 위치

정규언어는 [문맥 자유 언어](context-free-grammars.md)에 진부분집합으로 포함되고, 그 위로 문맥의존언어, 결정가능언어, 재귀적 열거가능언어가 이어진다. 앞의 세 단계는 기억 장치의 종류로 갈린다. 유한 오토마타는 기억 장치가 없고, 푸시다운 오토마타는 스택 하나를, 선형 유계 오토마타는 입력 길이만큼의 테이프를 쓴다. 결정가능 언어와 재귀적 열거가능 언어는 둘 다 무제한 테이프의 Turing 기계로 정의되고, 기계가 모든 입력에서 멈추는지로 갈린다.

유한 오토마타에서는 앞의 결정 문제가 모두 결정가능하다. [계산 가능성](computability.md)의 Turing 기계에서는 [정지 문제](halting-problem.md)가 결정불가능하고, [Rice 정리](rice-theorem.md)에 따라 자명하지 않은 의미론적 성질이 전부 결정불가능하다.

유한 모노이드도 정규언어를 판정한다. $\Sigma^\ast$ 에서 유한 모노이드로의 준동형으로 인식되는 언어가 정확히 정규언어이며, 이 관점이 정규언어의 부분족(예: [스타 없는 언어](star-free-languages.md) = aperiodic 모노이드)을 분류하는 도구가 된다[^1].

# 활용

## 실제 쓰임

- 어휘 분석. 컴파일러의 토크나이저는 각 토큰 종류를 정규 표현식으로 적고, Thompson 구성과 부분집합 구성을 거쳐 하나의 DFA 로 합친다. lex/flex 가 이 과정을 자동화한다.
- 문자열 검색. [Knuth–Morris–Pratt 알고리즘](knuth-morris-pratt.md)의 실패 함수는 패턴에 대한 DFA 를 암묵적으로 만든 것이고, [Aho–Corasick 알고리즘](aho-corasick.md)은 여러 패턴을 동시에 처리하는 오토마타다.
- 정규 표현식 엔진. 역참조 없는 표준 정규 표현식은 DFA 로 컴파일해 입력 길이에 선형으로 매칭할 수 있다. 반면 역참조를 허용하는 확장 문법은 정규언어를 벗어나고 백트래킹이 지수 시간까지 갈 수 있다.
- 모델 검사와 프로토콜 검증. 유한 상태 시스템의 명세를 오토마타로 적고 교집합의 공허성으로 위반 여부를 판정한다. 무한 문자열을 다루는 [Büchi 오토마타](buchi-automata.md)로 확장하면 [선형 시제 논리](linear-temporal-logic.md)(linear temporal logic, LTL) 검증이 된다.
- 하드웨어. 순차 논리 회로는 유한 상태 기계이고, 상태 최소화는 플립플롭 개수를 줄이는 합성 기법이다.

## 이론적 연결

- 동치관계. Myhill–Nerode 정리의 최소 DFA 는 기계 없이 언어 $L$ 만으로 정의되는 동치관계 $\equiv_L$ 의 동치류로 구성된다.
- 대수와 논리. 정규언어는 문자열 위의 단항 2차 논리(monadic second-order logic, MSO)로 정의 가능한 언어와 일치한다([Büchi–Elgot–Trakhtenbrot 정리](buchi-elgot-trakhtenbrot-theorem.md)). [1차 논리](first-order-logic.md)로만 정의 가능한 언어는 스타 없는 정규언어와 일치한다.
- 학습 이론. Angluin 의 L* 알고리즘은 소속 질의와 동치 질의만으로 최소 DFA 를 다항시간에 학습한다. 관측표의 행이 곧 Myhill–Nerode 동치류의 근사다[^2].

[^1]: J. E. Hopcroft, R. Motwani, J. D. Ullman, Introduction to Automata Theory, Languages, and Computation, https://archive.org/details/introductiontoau0000hopc
[^2]: D. Angluin, Learning Regular Sets from Queries and Counterexamples, Information and Computation 75(2), 1987, https://www.sciencedirect.com/science/article/pii/0890540187900526

# 연관 문서

## 선수지식

- [계산 가능성](computability.md)
- [동치관계](equivalence-relations.md)

## 더 알아보기

### 언어와 논리

- [문맥 자유 문법](context-free-grammars.md)
- [나무 오토마타](tree-automata.md)
- [Büchi–Elgot–Trakhtenbrot 정리](buchi-elgot-trakhtenbrot-theorem.md)

### 문자열과 수열

- [Knuth–Morris–Pratt 알고리즘](knuth-morris-pratt.md)
- [접미사 오토마톤](suffix-automaton.md)
- [Thue–Morse 수열](thue-morse-sequence.md)

#computation #algorithms #logic
