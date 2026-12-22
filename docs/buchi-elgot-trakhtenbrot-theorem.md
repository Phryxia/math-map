# Büchi–Elgot–Trakhtenbrot 정리

# 개요

**Büchi–Elgot–Trakhtenbrot 정리(Büchi–Elgot–Trakhtenbrot theorem)** 는 문자열의 성질을 위치의 집합을 고르는 논리식으로 적을 수 있는 것과 유한 오토마타로 판정할 수 있는 것이 같다는 정리다. $a$ 와 $b$ 로 된 문자열에서 $a$ 가 짝수 번 나온다는 성질은 글자를 읽으며 홀짝 하나만 기억하는 기계로 판정되지만, 위치를 하나씩 고르는 문장으로는 적히지 않는다. 이 정리는 기계의 상태를 위치의 집합으로 바꾸어 기계를 문장으로 옮기고, 문장의 한정사를 기계가 추측하는 글자로 바꾸어 문장을 기계로 옮긴다.

# 직관

$a$ 가 짝수 번 나오는지를 [유한 오토마타](finite-automata.md)로 판정하는 기계는 상태 둘이면 된다. 짝수 상태 $e$ 에서 시작해 $a$ 를 읽으면 홀수 상태 $o$ 로, $o$ 에서 $a$ 를 읽으면 $e$ 로 가고, $b$ 는 상태를 바꾸지 않는다. 끝에서 $e$ 에 있으면 받아들인다. 문자열 $abab$ 를 읽으면 네 글자를 읽은 뒤의 상태가 차례로 $o,o,e,e$ 이므로 받아들여진다.

이 성질을 논리식으로 적으려 한다. 문자열의 위치 $1,2,3,4$ 를 원소로, 위치의 앞뒤를 순서로, 그 위치의 글자가 $a$ 라는 것을 술어로 본다. 위치를 하나씩 고르는 [1차 논리](first-order-logic.md)의 문장은 $a$ 뒤에 $b$ 가 있다는 것은 적지만 홀짝은 적지 못한다. $a$ 만으로 된 문자열 $a^n$ 은 원소 $n$ 개의 선형순서와 같고, [Ehrenfeucht–Fraïssé 게임](ehrenfeucht-fraisse-games.md)은 유한 선형순서의 원소 개수의 홀짝이 1차 문장으로 적히지 않음을 보인다.

기계가 들고 다니는 것은 상태 하나다.

그래서 "읽은 뒤 홀수 상태인 위치의 집합 $X$" 를 고르면 된다. $abab$ 에서는 $X=\lbrace 1,2\rbrace$ 이다. $X$ 가 맞게 골라졌는지는 위치를 하나씩 보며 확인할 수 있다. 첫 위치는 글자가 $a$ 일 때만 $X$ 에 들고, 다음 위치는 앞 위치의 소속을 그 글자가 $a$ 일 때만 뒤집으며, 마지막 위치는 $X$ 에 들지 않는다.

이 확인은 1차 문장이고, 앞에 그런 집합 $X$ 가 존재한다는 한정사를 붙이면 성질 전체가 한 문장으로 적힌다. 거꾸로 이런 문장을 기계로 옮길 때는 위치마다 그 위치가 $X$ 에 드는지를 나타내는 비트를 글자에 덧붙인다. 집합 $X$ 의 존재는 기계가 글자를 읽으면서 그 비트를 추측하는 것이 된다.

# 정의

## 문자열 구조

유한 알파벳 $\Sigma$ 위의 문자열 $w=w_1w_2\cdots w_n$ 의 **문자열 구조(word structure)** 는 원소 집합 $\lbrace 1,\dots,n\rbrace$ 에 위치의 순서 $\lt$ 와 글자마다의 단항 관계 $P_a=\lbrace i : w_i=a\rbrace$ 를 준 구조다. 빈 문자열은 원소가 없는 구조다. $abab$ 의 문자열 구조는 원소 $1,2,3,4$ 에 $P_a=\lbrace 1,3\rbrace$, $P_b=\lbrace 2,4\rbrace$ 를 준 것이다.

## 단항 2차 논리

**단항 2차 논리(monadic second-order logic, MSO)** 는 원소를 가리키는 변수 $x,y,\dots$ 와 원소의 집합을 가리키는 변수 $X,Y,\dots$ 를 함께 쓰는 논리다. 원자식은 $x\lt y$, $x=y$, $P_a x$, $Xx$ 이고, $Xx$ 는 $x$ 가 $X$ 에 든다는 뜻이다. 논리식은 원자식에서 부정, 논리곱, 논리합, 원소 위의 한정사 $\exists x$, $\forall x$, 집합 위의 한정사 $\exists X$, $\forall X$ 로 만든다. "단항" 은 한정사가 고르는 관계가 원소의 집합, 곧 항수 $1$ 인 관계뿐이라는 뜻이다.

자유 변수가 없는 MSO 문장 $\varphi$ 가 정의하는 언어는 $L(\varphi)=\lbrace w\in\Sigma^\ast : w\models\varphi\rbrace$ 이다. 언어가 **MSO 로 정의 가능하다(MSO-definable)** 는 것은 그 언어를 정의하는 MSO 문장이 있다는 뜻이다.

직관 절의 문장을 적는다. 첫 위치, 마지막 위치, 바로 다음 위치는 1차 논리식으로 정의된다.

$$
\begin{aligned}
\mathrm{first}(x)&:\thinspace\neg\exists y\thinspace(y\lt x),\qquad \mathrm{last}(x):\thinspace\neg\exists y\thinspace(x\lt y),\cr
S(x,y)&:\thinspace x\lt y\wedge\neg\exists z\thinspace(x\lt z\wedge z\lt y)
\end{aligned}
$$

$a$ 가 짝수 번 나온다는 성질은 다음 문장이다.

$$
\begin{aligned}
\exists X\thinspace\Bigl(&\forall x\thinspace\bigl(\mathrm{first}(x)\to(Xx\leftrightarrow P_a x)\bigr)\cr
\wedge\thinspace&\forall x\thinspace\forall y\thinspace\bigl(S(x,y)\to(Xy\leftrightarrow\neg(Xx\leftrightarrow P_a y))\bigr)\cr
\wedge\thinspace&\forall x\thinspace\bigl(\mathrm{last}(x)\to\neg Xx\bigr)\Bigr)
\end{aligned}
$$

둘째 줄이 "앞 위치의 소속을 글자가 $a$ 일 때만 뒤집는다" 이다. $abab$ 에서 $X=\lbrace 1,2\rbrace$ 가 세 줄을 모두 만족한다. 빈 문자열에서는 세 줄의 $\forall$ 가 모두 참이므로 받아들여지고, $a$ 가 $0$ 번 나오므로 맞다.

# 성질

## Büchi–Elgot–Trakhtenbrot 정리

언어 $L\subseteq\Sigma^\ast$ 에 대해 다음 둘은 동치다.[^1][^2]

1. $L$ 은 정규언어다.
2. $L$ 은 MSO 로 정의 가능하다.

## 오토마타에서 문장으로

DFA(deterministic finite automaton) $M=(Q,\Sigma,\delta,q_0,F)$ 의 상태를 $q_0,\dots,q_{m-1}$ 이라 한다. 상태마다 집합 변수 $X_q$ 를 두고, $X_q$ 를 "읽은 뒤 상태가 $q$ 인 위치의 집합" 으로 고른다. 다음 문장이 $L(M)$ 의 비어 있지 않은 문자열을 정의한다.

$$
\begin{aligned}
\exists X_{q_0}\cdots\exists X_{q_{m-1}}\thinspace\Bigl(&\mathrm{Part}\wedge\forall x\thinspace\Bigl(\mathrm{first}(x)\to\bigwedge_{a\in\Sigma}\bigl(P_a x\to X_{\delta(q_0,a)}x\bigr)\Bigr)\cr
\wedge\thinspace&\forall x\thinspace\forall y\thinspace\Bigl(S(x,y)\to\bigwedge_{p\in Q,\thinspace a\in\Sigma}\bigl(X_p x\wedge P_a y\to X_{\delta(p,a)}y\bigr)\Bigr)\cr
\wedge\thinspace&\forall x\thinspace\Bigl(\mathrm{last}(x)\to\bigvee_{q\in F}X_q x\Bigr)\Bigr)
\end{aligned}
$$

$\mathrm{Part}$ 는 모든 위치가 $X_q$ 가운데 정확히 하나에 든다는 1차 논리식이다. 둘째 줄이 전이함수를 위치마다 확인하므로, 조건을 만족하는 집합의 조는 $M$ 의 실행 하나뿐이다. 빈 문자열은 $q_0\in F$ 일 때 논리합 $\neg\exists x\thinspace(x=x)$ 를 더해 받아들이고, 아니면 논리곱 $\exists x\thinspace(x=x)$ 를 더해 거부한다. 직관 절의 문장은 $X_o$ 하나만 쓰고 $X_e$ 를 $X_o$ 의 여집합으로 대신한 것이다.

## 문장에서 오토마타로

자유 변수가 있는 논리식을 다루기 위해 원소 변수 $x$ 를 원소가 하나인 집합 변수로 바꾸고, 자유 집합 변수가 $X_1,\dots,X_k$ 인 논리식을 알파벳 $\Sigma\times\lbrace 0,1\rbrace^k$ 위의 언어로 본다. 위치 $i$ 의 글자는 $(w_i, b_1,\dots,b_k)$ 이고 $b_j$ 는 $i$ 가 $X_j$ 에 들 때 $1$ 이다. 직관 절의 $abab$ 와 $X=\lbrace 1,2\rbrace$ 는 $(a,1)(b,1)(a,0)(b,0)$ 이 된다.

논리식의 구성에 대한 귀납법으로 각 논리식이 정의하는 언어가 정규언어임을 보인다.

- 원자식. $X$ 의 원소가 하나라는 것, $X\subseteq Y$, $X\subseteq P_a$, $X$ 의 원소가 $Y$ 의 원소보다 앞이라는 것은 각각 상태 몇 개의 DFA 로 판정된다. $X\subseteq Y$ 는 $b_X=1$, $b_Y=0$ 인 글자를 한 번도 읽지 않았는지만 기억하면 된다.
- 논리합과 논리곱. 두 DFA 를 함께 돌리는 곱 구성이다.
- 부정. DFA 의 수용 상태를 여집합으로 바꾼다.
- 집합 한정사 $\exists X_j$. 글자에서 $b_j$ 성분을 지운다. 지운 뒤의 NFA(nondeterministic finite automaton) 는 위치마다 $b_j$ 를 추측하며 원래 DFA 를 돌린다. 직관 절의 문장에서는 $(a,1)(b,1)(a,0)(b,0)$ 의 둘째 성분을 지운 $abab$ 를 NFA 가 받아들인다. $\forall X$ 는 $\neg\exists X\neg$ 로 바꾼다.

부정을 적용하려면 DFA 가 필요하므로, 한정사 뒤에 부정이 오면 [유한 오토마타](finite-automata.md)의 부분집합 구성으로 결정화한다.

## 번역의 크기

문장에서 오토마타로 가는 번역은 집합 한정사와 부정이 번갈아 나올 때마다 부분집합 구성을 한 번씩 거치므로, 번갈아 나오는 횟수 $m$ 에 대해 상태 수가 높이 $m$ 의 지수 탑 $2^{2^{\cdot^{\cdot^{n}}}}$ 까지 커진다. 이 증가는 줄일 수 없다. 문자열 위의 MSO 문장이 참인 문자열을 갖는지 판정하는 문제는 어떤 고정된 높이의 지수 탑으로도 시간이 유계되지 않는다.[^3]

## 결정 가능성

MSO 문장 $\varphi$ 가 어떤 유한 문자열에서 참인지는 결정 가능하다. 성질 절의 번역으로 $\varphi$ 의 오토마타를 만들고, 시작 상태에서 수용 상태로 가는 경로가 있는지 본다. 유한 집합을 비트열로 적으면 자연수 위의 후속자 함수에 대한 약한 단항 2차 이론(weak monadic second-order theory of one successor, WS1S)의 문장이 문자열 위의 MSO 문장이 되므로, WS1S 도 결정 가능하다.

## 1차 논리와 스타 없는 언어

MSO 에서 집합 한정사를 빼고 1차 논리만 쓰면 정의되는 언어는 [스타 없는 언어](star-free-languages.md)(star-free language)다. 스타 없는 언어는 글자에서 시작해 합집합, 접합, 여집합만으로, Kleene 스타 없이 만든 언어다.[^4] $a$ 뒤에 $b$ 가 있는 문자열의 언어는 $\Sigma^\ast$ 가 $\emptyset$ 의 여집합이므로 $\Sigma^\ast a\Sigma^\ast b\Sigma^\ast$ 로 스타 없이 적힌다. 직관 절의 $a$ 가 짝수 번 나오는 문자열의 언어는 스타 없는 언어가 아니고, 1차 문장으로 적히지 않는 것과 맞는다.

# 활용

- 검증 도구. WS1S 의 결정 절차가 하드웨어 회로와 자료구조의 성질을 MSO 문장으로 적고 오토마타로 번역해 확인하는 데 쓰인다. 번역의 크기는 최악에 지수 탑이지만 실제 명세에서는 중간 오토마타를 최소화하며 진행한다.
- 나무와 그래프로의 확장. 같은 번역을 순위 나무에 적용하면 [나무 오토마타](tree-automata.md)의 단항 2차 논리 대응이 되고, 나무 분해가 있는 그래프로 옮기면 [Courcelle 정리](courcelle-theorem.md)가 된다.
- 기술 복잡도. [Fagin 정리](fagin-theorem.md)는 아무 항수의 관계를 고르는 존재 2차 문장이 NP(nondeterministic polynomial time)와 같다고 말한다. 문자열 위에서 고르는 관계를 단항으로 제한하면 정의되는 언어가 정규언어로 줄어든다.
- 무한 문자열. Büchi 는 무한 문자열을 읽는 [Büchi 오토마타](buchi-automata.md)로 같은 대응을 세워 후속자 함수에 대한 단항 2차 이론(S1S)의 결정 가능성을 증명했고, [선형 시제 논리](linear-temporal-logic.md)(linear temporal logic, LTL)의 모델 검사가 이 오토마타를 쓴다.

[^1]: J. R. Büchi, "Weak second-order arithmetic and finite automata", Zeitschrift für mathematische Logik und Grundlagen der Mathematik 6 (1960), 66–92.

[^2]: C. C. Elgot, "Decision problems of finite automata design and related arithmetics", Transactions of the American Mathematical Society 98 (1961), 21–51.

[^3]: A. R. Meyer, "Weak monadic second order theory of successor is not elementary-recursive", Logic Colloquium (Boston 1972–73), Lecture Notes in Mathematics 453, Springer (1975), 132–154.

[^4]: R. McNaughton, S. Papert, *Counter-Free Automata*, MIT Press (1971).

# 연관 문서

## 선수지식

- [유한 오토마타](finite-automata.md)
- [1차 논리](first-order-logic.md)

## 더 알아보기

- [스타 없는 언어](star-free-languages.md)
- [Büchi 오토마타](buchi-automata.md)

#computation #logic
