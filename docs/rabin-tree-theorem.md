# Rabin 나무 정리

# 개요

**Rabin 나무 정리(Rabin's tree theorem)** 는 무한 이진 나무의 꼭짓점과 그 집합에 관한 단항 2차 논리의 문장이 참인지 기계적으로 판정할 수 있다는 정리다. 프로그램이 매 걸음 두 갈래 가운데 하나를 고르면 가능한 실행 전체가 무한 이진 나무를 이루고, "모든 실행에서 오류 표시가 유한 번만 나온다" 는 요구는 이 나무의 꼭짓점 집합에 관한 문장이다. Rabin 은 이런 문장을 무한 나무를 읽는 오토마타로 바꾸고, 그 오토마타가 받아들이는 나무가 있는지를 판정해 문장의 참 거짓을 정했다.

# 직관

[Büchi 오토마타](buchi-automata.md)는 자연수에 다음 수를 주는 함수 하나만 있는 구조에 관한 단항 2차 논리의 문장을 판정한다. 자연수 대신 무한 이진 나무를 놓는다. 꼭짓점은 $0$ 과 $1$ 로 된 유한 문자열이고, 뿌리는 빈 문자열 $\varepsilon$, 꼭짓점 $v$ 의 두 자식은 $v0$ 과 $v1$ 이다.

꼭짓점 집합 $X$ 하나는 꼭짓점마다 $X$ 에 들면 $1$, 아니면 $0$ 을 적은 나무와 같다. 아래 그림은 그런 나무의 위쪽 세 층이고, 원 안의 수가 그 꼭짓점에 적힌 값이며, 회색 글자는 꼭짓점의 이름이다.

![뿌리에 1, 왼쪽 자식에 0, 오른쪽 자식에 1 이 적히고 손자 넷에 0, 1, 0, 0 이 적힌 무한 이진 나무의 위쪽 세 층](figures/rabin-tree-theorem-labeled-tree.svg)

뿌리에서 매번 한 자식으로 내려가는 무한한 꼭짓점의 열이 경로다. 물음은 "모든 경로에서 $1$ 이 유한 번만 나오는가" 다. 무한 문자열 하나라면 Büchi 오토마타가 따라가며 읽으면 되지만, 나무에는 경로가 셀 수 없이 많아 하나씩 따라갈 수 없다.

그래서 기계를 모든 꼭짓점에 동시에 놓는다. 기계는 꼭짓점의 값을 읽고 두 자식에 상태를 하나씩 보내며, 상태는 부모에 적힌 값으로 정한다. 그러면 한 경로를 따라 무한히 자주 나오는 상태가 그 경로에서 무한히 자주 나오는 값을 알려 준다.

판정 조건은 경로마다 "상태 $q_1$ 은 유한 번, 상태 $q_0$ 은 무한 번" 이어야 한다. Büchi 의 조건은 "어떤 상태가 무한 번" 만 요구할 수 있어서 이 조건을 적지 못한다. "이 상태들은 유한 번, 저 상태들은 무한 번" 의 쌍을 판정 조건으로 쓰는 기계가 Rabin 나무 오토마타다.

# 정의

## 무한 이진 나무

**무한 이진 나무(infinite binary tree)** 는 $T=\lbrace 0,1\rbrace^\ast$ 이고, $v\in T$ 의 자식은 $v0$ 과 $v1$ 이다. 알파벳 $\Sigma$ 위의 **나무(Σ-labeled tree)** 는 함수 $t:T\to\Sigma$ 다. **경로(path)** 는 $\pi_0=\varepsilon$ 이고 모든 $i$ 에서 $\pi_{i+1}$ 이 $\pi_i$ 의 자식인 무한열 $\pi_0\pi_1\pi_2\cdots$ 이다.

직관 절의 그림은 $\Sigma=\lbrace 0,1\rbrace$ 위의 나무에서 $t(\varepsilon)=1$, $t(0)=0$, $t(1)=1$ 인 것이다. 꼭짓점 $\varepsilon,1,10$ 을 지나는 경로를 따라 읽은 값은 $1,1,0$ 으로 시작한다.

## Rabin 나무 오토마타

**Rabin 나무 오토마타(Rabin tree automaton)** 는 $\mathcal A=(Q,\Sigma,\Delta,q_0,\Omega)$ 다. $Q$ 는 유한 상태 집합, $\Delta\subseteq Q\times\Sigma\times Q\times Q$ 는 전이 관계, $q_0$ 은 시작 상태다. $\Omega$ 는 상태 집합의 쌍 $(E_1,F_1),\dots,(E_k,F_k)$ 의 목록이고, 이것을 **Rabin 조건(Rabin condition)** 이라 한다.

나무 $t$ 위의 **실행(run)** 은 $r(\varepsilon)=q_0$ 이고 모든 꼭짓점 $v$ 에서 $(r(v),t(v),r(v0),r(v1))\in\Delta$ 인 함수 $r:T\to Q$ 다. 경로 $\pi$ 를 따라 $r$ 에 무한히 자주 나오는 상태의 집합을 $\mathrm{Inf}(r,\pi)$ 라 한다. 모든 경로 $\pi$ 에서 어떤 $i$ 가 있어 다음이 성립하면 실행 $r$ 이 받아들이는 실행이다.

$$
\mathrm{Inf}(r,\pi)\cap E_i=\emptyset,\qquad\mathrm{Inf}(r,\pi)\cap F_i\ne\emptyset
$$

받아들이는 실행이 있는 나무 전체를 $\mathcal A$ 가 인식하는 나무 언어라 한다. 직관 절의 기계는 $Q=\lbrace q_0,q_1\rbrace$ 이고, 모든 $q$ 와 $\sigma$ 에서 $(q,\sigma,q_\sigma,q_\sigma)\in\Delta$ 이며, $\Omega$ 는 쌍 $(\lbrace q_1\rbrace,\lbrace q_0\rbrace)$ 하나다. 이 기계는 모든 경로에서 $1$ 이 유한 번만 나오는 나무를 인식한다.

## S2S

**S2S(monadic second-order theory of two successors)** 는 무한 이진 나무 $T$ 위에서 두 자식 함수 $s_0(v)=v0$, $s_1(v)=v1$ 과 소속 관계 $\in$ 로 적는 단항 2차 논리다. 1차 변수는 꼭짓점을, 2차 변수는 꼭짓점 집합을 가리키고, 한정사는 두 종류 변수 모두에 쓴다. 예를 들어 $X$ 가 한 경로의 꼭짓점 전체라는 것은 다음 식이다.

$$
\begin{aligned}
&\varepsilon\in X\wedge\forall v\thinspace\bigl(v\in X\to(s_0(v)\in X\leftrightarrow s_1(v)\notin X)\bigr)\cr
&\wedge\forall v\thinspace\bigl(s_0(v)\in X\vee s_1(v)\in X\to v\in X\bigr)
\end{aligned}
$$

# 성질

## Rabin 나무 정리

S2S 의 식 $\varphi(X_1,\dots,X_k)$ 마다, 알파벳 $\lbrace 0,1\rbrace^k$ 위의 Rabin 나무 오토마타 $\mathcal A_\varphi$ 가 있어서, $\mathcal A_\varphi$ 가 인식하는 나무는 꼭짓점마다 $(X_1,\dots,X_k)$ 에 속하는지를 적은 나무 가운데 $\varphi$ 를 참으로 만드는 것과 같다. 거꾸로 Rabin 나무 오토마타가 인식하는 나무 언어는 S2S 의 식으로 정의된다. 따라서 S2S 는 결정 가능하다.[^1]

증명은 [Büchi–Elgot–Trakhtenbrot 정리](buchi-elgot-trakhtenbrot-theorem.md)의 번역을 따른다. $\wedge$ 는 곱 오토마타로, $\exists X$ 는 $X$ 의 칸을 지우는 사영으로, $\neg$ 는 여집합 오토마타로 옮긴다. 문장은 자유 변수가 없으므로 그 오토마타가 인식하는 나무가 있는지가 문장의 참 거짓이다.

## 여집합 닫힘

Rabin 나무 오토마타가 인식하는 나무 언어의 여집합은 다시 Rabin 나무 오토마타로 인식된다. 이것이 증명에서 가장 어려운 단계다.[^1]

Gurevich 와 Harrington 은 이 단계를 게임으로 증명했다.[^2] 나무 $t$ 를 받아들이는지는 오토마타가 꼭짓점마다 전이를 고르고 상대가 자식 하나를 골라 내려가는 무한 게임에서 오토마타가 이기는지와 같다. 이 게임은 유한한 기억만 쓰는 전략으로 승부가 정해지므로, 받아들이지 않는 나무에서는 상대의 유한 기억 전략이 있고, 여집합 오토마타는 이 전략을 추측해 확인한다.

## 공허성과 정칙 나무

Rabin 나무 오토마타가 인식하는 나무가 있는지는 결정 가능하다. 인식하는 나무가 있으면 그 가운데 서로 다른 부분나무가 유한 개뿐인 나무가 있다.[^3] 이런 나무를 **정칙 나무(regular tree)** 라 하고, 유한 그래프를 펼쳐 얻는다.

## Büchi 나무 오토마타의 한계

판정 조건을 "경로마다 $F$ 의 상태가 무한 번" 으로 둔 Büchi 나무 오토마타는 Rabin 나무 오토마타보다 약하다. 모든 경로에서 $1$ 이 유한 번만 나오는 나무 전체는 어떤 Büchi 나무 오토마타로도 인식되지 않는다.[^4] 무한 문자열에서는 비결정적 Büchi 오토마타와 Rabin 조건의 오토마타가 같은 언어를 인식하므로, 이 차이는 나무에서 생긴다.

## 판정의 비용

자연수 위의 후속자 이론 S1S(monadic second-order theory of one successor)는 S2S 안에서 꼭짓점 $\varepsilon,0,00,\dots$ 로 해석된다. 집합 변수를 유한 집합으로 제한한 약한 S1S 조차 판정 시간이 식의 길이에 대한 어떤 고정된 높이의 지수 탑으로도 유계되지 않는다.[^5] 약한 S1S 는 S1S 안에서 해석되므로 S1S 와 S2S 의 판정도 그렇다.

# 활용

- 다른 이론의 결정 가능성. Rabin 은 셀 수 있는 선형순서 전체의 단항 2차 이론을 S2S 안에서 해석해 결정 가능성을 증명했다.[^1] 유리수의 순서는 무한 이진 나무의 꼭짓점을 왼쪽에서 오른쪽으로 읽는 순서로 적힌다.
- 프로그램 논리의 만족 가능성. [양상 μ 계산](modal-mu-calculus.md)이나 CTL*(computation tree logic star)의 식이 어떤 Kripke 구조에서 참일 수 있는지는, 식이 참인 구조를 펼친 나무를 인식하는 나무 오토마타를 만들고 공허성을 판정해 정한다. 공허성 판정에서 정칙 나무가 나오므로 만족시키는 유한 구조도 함께 얻는다.
- 반응형 시스템의 합성. 환경의 입력마다 출력을 정하는 프로그램은 입력 열을 꼭짓점으로 하는 나무에 출력을 적은 것이고, 명세를 만족하는 프로그램이 있는지는 그런 나무를 인식하는 오토마타의 공허성 판정이다.[^3] [선형 시제 논리](linear-temporal-logic.md)의 명세에서 프로그램을 만드는 합성이 이 방법을 쓴다.

[^1]: M. O. Rabin, "Decidability of second-order theories and automata on infinite trees", Transactions of the American Mathematical Society 141 (1969), 1–35.

[^2]: Y. Gurevich, L. Harrington, "Trees, automata, and games", Proceedings of the 14th ACM Symposium on Theory of Computing (1982), 60–65.

[^3]: M. O. Rabin, Automata on Infinite Objects and Church's Problem, CBMS Regional Conference Series in Mathematics 13, American Mathematical Society (1972).

[^4]: M. O. Rabin, "Weakly definable relations and special automata", in Y. Bar-Hillel (ed.), Mathematical Logic and Foundations of Set Theory, North-Holland (1970), 1–23.

[^5]: A. R. Meyer, "Weak monadic second order theory of successor is not elementary-recursive", in Logic Colloquium, Lecture Notes in Mathematics 453, Springer (1975), 132–154.

# 연관 문서

## 선수지식

- [Büchi 오토마타](buchi-automata.md)
- [나무 오토마타](tree-automata.md)

## 더 알아보기

아직 연결한 문서가 없다.

#computation #logic
