# Büchi 오토마타

# 개요

**Büchi 오토마타(Büchi automaton)** 는 끝나지 않는 문자열을 읽고, 수용 상태를 무한히 자주 지나면 그 문자열을 받아들이는 유한 오토마타다. 멈추지 않고 도는 서버의 기록을 요청 $a$ 와 응답 $b$ 의 끝없는 열로 적으면, 기록에 마지막이 없으므로 요청 뒤에는 언젠가 응답이 온다는 성질은 마지막 상태로 판정할 수 없다. Büchi 오토마타는 받아들임을 무한히 자주 지나는 상태로 정해, 이런 성질을 유한 개의 상태로 판정하고 그 판정을 프로그램 검증에 쓴다.

# 직관

[유한 오토마타](finite-automata.md)는 입력을 다 읽은 뒤의 상태로 받아들임을 정한다. $a,b$ 의 끝없는 열 $w=w_0w_1w_2\cdots$ 에서 $b$ 가 무한히 자주 나오는지를 판정하려 한다. 상태를 $q_a$(방금 읽은 글자가 $a$)와 $q_b$(방금 읽은 글자가 $b$) 둘로 두면, 이 성질은 기계가 $q_b$ 를 무한히 자주 지난다는 것과 같다. $(ab)(ab)(ab)\cdots$ 은 $q_b$ 를 두 글자마다 지나므로 받아들여지고, $baaa\cdots$ 는 $q_b$ 를 한 번만 지나므로 거부된다.

$a$ 가 유한 번만 나온다는 성질은 마지막 $a$ 가 언제인지 미리 알 수 없으므로 이렇게 판정되지 않는다. 상태 $p_0$ 에서 $a$, $b$ 를 읽으며 머물다가, 어느 $b$ 에서 "이제부터 $b$ 뿐이다" 를 추측해 상태 $p_1$ 로 가고, $p_1$ 에서는 $b$ 만 읽을 수 있게 하면 된다. 추측이 맞는 실행만 $p_1$ 을 무한히 자주 지난다.

# 정의

## 무한 문자열

알파벳 $\Sigma$ 위의 **무한 문자열(ω-word)** 은 함수 $w:\mathbb N\to\Sigma$ 이고 $w=w_0w_1w_2\cdots$ 로 쓴다. 무한 문자열 전체를 $\Sigma^\omega$ 라 한다. 유한 문자열의 언어 $V$ 에 대해 $V^\omega$ 는 $V$ 의 비어 있지 않은 낱말을 끝없이 이어 붙인 무한 문자열 전체다. 직관 절의 $(ab)(ab)\cdots$ 은 $\lbrace ab\rbrace^\omega$ 의 유일한 원소 $(ab)^\omega$ 이다.

## Büchi 오토마타

Büchi 오토마타는 $\mathcal A=(Q,\Sigma,\Delta,q_0,F)$ 다. $Q$ 는 유한 상태 집합, $\Delta\subseteq Q\times\Sigma\times Q$ 는 전이 관계, $q_0$ 은 시작 상태, $F\subseteq Q$ 는 수용 상태 집합이다. 무한 문자열 $w$ 위의 **실행(run)** 은 $\rho_0=q_0$ 이고 모든 $i$ 에서 $(\rho_i,w_i,\rho_{i+1})\in\Delta$ 인 상태의 열 $\rho_0\rho_1\rho_2\cdots$ 이다.

실행 $\rho$ 에 무한히 자주 나오는 상태의 집합을 $\mathrm{Inf}(\rho)$ 라 한다. $\mathrm{Inf}(\rho)\cap F\ne\emptyset$ 인 실행이 하나라도 있으면 $\mathcal A$ 가 $w$ 를 **받아들인다(accepts)**. 받아들이는 무한 문자열 전체 $L(\mathcal A)$ 를 $\mathcal A$ 가 인식하는 언어라 하고, 어떤 Büchi 오토마타가 인식하는 언어를 **ω-정규언어(ω-regular language)** 라 한다.

직관 절의 첫 기계는 $\Delta$ 가 글자마다 다음 상태를 하나로 정하는 **결정적(deterministic)** 오토마타이고 $F=\lbrace q_b\rbrace$ 이다. 둘째 기계는 $F=\lbrace p_1\rbrace$ 이고 $(p_0,b,p_0)$ 과 $(p_0,b,p_1)$ 을 둘 다 가진다. $p_1$ 에서 $a$ 를 읽는 전이는 없으므로, $a$ 가 무한히 나오는 문자열에서 $p_1$ 로 간 실행은 거기서 끊긴다.

# 성질

## ω-정규 표현식

$L\subseteq\Sigma^\omega$ 가 ω-정규언어인 것은 정규언어 $U_1,V_1,\dots,U_m,V_m$ 이 있어 다음이 성립하는 것과 동치다.[^1]

$$
L=U_1V_1^\omega\cup\cdots\cup U_mV_m^\omega
$$

받아들이는 실행은 수용 상태 $f$ 하나를 무한히 지나므로, 시작에서 $f$ 까지 가는 낱말 하나와 $f$ 에서 $f$ 로 돌아오는 낱말들의 끝없는 이음으로 쪼개진다. 직관 절의 두 언어는 $((a+b)^\ast b)^\omega$ 와 $(a+b)^\ast b^\omega$ 다.

## 결정적 판본의 약함

$a$ 가 유한 번만 나오는 무한 문자열의 언어는 어떤 결정적 Büchi 오토마타도 인식하지 못한다. 결정적 기계 $\mathcal D$ 가 인식한다고 하자. $b^\omega$ 가 받아들여지므로 어떤 $n_1$ 에서 $b^{n_1}$ 을 읽은 뒤 $F$ 에 있다. $b^{n_1}ab^\omega$ 도 받아들여지므로 어떤 $n_2$ 에서 $b^{n_1}ab^{n_2}$ 를 읽은 뒤 $F$ 에 있다.

이를 되풀이하면 $b^{n_1}ab^{n_2}ab^{n_3}\cdots$ 의 유일한 실행이 $F$ 를 무한히 자주 지나므로 이 문자열이 받아들여진다. 그런데 이 문자열에는 $a$ 가 무한히 나오므로 모순이다. 그래서 유한 문자열과 달리 무한 문자열에서는 비결정성이 인식하는 언어를 늘린다.

## 닫힘성과 공백성

ω-정규언어는 합집합, 교집합, 글자를 다른 알파벳의 글자로 바꾸는 사영에 닫혀 있다. 합집합은 두 기계를 나란히 두고, 사영은 바꾸기 전의 글자를 추측하게 한다. 교집합은 곱 구성에 "다음에 기다리는 쪽이 어느 기계의 수용 상태인가" 를 적는 표지 하나를 더한다.

인식하는 언어가 비어 있지 않은지는 상태와 전이의 개수에 선형인 시간에 판정된다. 시작 상태에서 갈 수 있고 자기 자신으로 돌아오는 순환 위에 있는 수용 상태가 있는지 보면 된다. 그런 상태가 있으면 시작에서 그 상태까지의 경로 뒤에 순환을 끝없이 되풀이하는 문자열이 받아들여진다.

## 여집합

ω-정규언어의 여집합은 ω-정규언어다.[^1] 앞에서 본 대로 결정적 판본으로 바꿀 수 없으므로, 부분집합 구성으로 결정화한 뒤 수용 상태를 뒤집는 방법은 통하지 않는다. Büchi 의 증명은 유한 낱말을 그 낱말이 두 상태 사이에 만드는 경로의 종류로 유한 개의 부류로 나누고, [Ramsey 이론](ramsey-theory.md)의 무한 Ramsey 정리로 모든 무한 문자열이 $UV^\omega$ 꼴 부류 하나에 들어감을 보인다.

상태 $n$ 개인 기계의 여집합을 인식하는 기계는 상태 $2^{O(n\log n)}$ 개로 만들 수 있다.[^2]

## S1S 의 결정 가능성

자연수 위의 후속자 함수에 대한 단항 2차 이론(monadic second-order theory of one successor, S1S)은 결정 가능하다.[^1] [Büchi–Elgot–Trakhtenbrot 정리](buchi-elgot-trakhtenbrot-theorem.md)의 번역에서 유한 오토마타를 Büchi 오토마타로 바꾸면, 자유 집합 변수가 $k$ 개인 논리식은 알파벳 $\lbrace 0,1\rbrace^k$ 위의 ω-정규언어를 정의한다. 집합 한정사는 사영으로, 부정은 여집합으로 옮겨지고, 문장의 참 거짓은 공백성 판정으로 정해진다.

# 활용

- [선형 시제 논리](linear-temporal-logic.md)(linear temporal logic, LTL)의 모델 검사. 명세 $\varphi$ 의 부정을 상태 $2^{O(\vert\varphi\vert)}$ 개의 Büchi 오토마타로 바꾸고, 검사할 시스템의 상태 그래프와 곱을 만든 뒤 공백성을 판정한다.[^3] 공백이 아니면 공백성 판정이 찾은 경로와 순환이 명세를 어기는 실행의 예다.
- 무한 나무로의 확장. Rabin 은 무한 나무를 읽는 오토마타로 같은 논법을 세워 두 후속자 함수에 대한 단항 2차 이론의 결정 가능성을 증명했다. 이것이 [Rabin 나무 정리](rabin-tree-theorem.md)다. 유한 나무 쪽은 [나무 오토마타](tree-automata.md)가 다룬다.
- 반응형 시스템의 합성. 환경과 번갈아 글자를 고르는 게임에서 결과 문자열이 ω-정규언어에 들도록 하는 전략을 찾는 문제가, Büchi 오토마타를 결정적 Muller 오토마타로 바꾸는 [McNaughton 정리](mcnaughton-theorem.md)의 구성과 그 위의 게임 풀이로 풀린다. 결정적 Büchi 오토마타로는 바꿀 수 없다는 것은 앞의 결정적 판본의 약함 절에서 보았다. 이것이 [Büchi–Landweber 정리](buchi-landweber-theorem.md)다.

[^1]: J. R. Büchi, "On a decision method in restricted second order arithmetic", in *Logic, Methodology and Philosophy of Science, Proceedings of the 1960 International Congress*, Stanford University Press (1962), 1–11.

[^2]: S. Safra, "On the complexity of ω-automata", *Proceedings of the 29th Annual Symposium on Foundations of Computer Science* (1988), 319–327.

[^3]: M. Y. Vardi, P. Wolper, "An automata-theoretic approach to automatic program verification", *Proceedings of the First Symposium on Logic in Computer Science* (1986), 332–344.

# 연관 문서

## 선수지식

- [Büchi–Elgot–Trakhtenbrot 정리](buchi-elgot-trakhtenbrot-theorem.md)

## 더 알아보기

- [선형 시제 논리](linear-temporal-logic.md)
- [Rabin 나무 정리](rabin-tree-theorem.md)
- [McNaughton 정리](mcnaughton-theorem.md)

#computation #logic
