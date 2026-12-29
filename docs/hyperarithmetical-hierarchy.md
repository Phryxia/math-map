# 초산술적 계층

# 개요

**초산술적 계층(hyperarithmetical hierarchy)** 은 [정지 문제](halting-problem.md)를 푸는 기계에 다시 그 기계의 정지 문제를 묻는 일을 무한 번 넘게 되풀이해 얻는 집합의 계층이다. 자연수에 대한 산술 문장의 참거짓을 모두 담은 집합은 이 되풀이를 유한 번 해서는 얻지 못하고, $\omega$ 번째 단계에서 얻는다. 초산술적 계층은 되풀이의 단계를 계산가능한 [서수](ordinals.md)로 매겨, 각 단계에서 계산되는 집합으로 집합의 복잡도를 잰다.

# 직관

[정지 문제](halting-problem.md) $\varnothing'$ 을 신탁으로 주고 다시 정지 문제를 물으면 $\varnothing''$ 이 나온다. 신탁에 대한 정지 문제를 만드는 이 연산이 [Turing 도약](turing-degrees.md)이다. 이것을 $n$ 번 되풀이한 $\varnothing^{(n)}$ 은 Post 정리에 따라 $\Sigma^0\_n$ 완전이고, [산술적 계층](arithmetical-hierarchy.md)의 $n$ 번째 층이 이 집합으로 설명된다. 모든 $n$ 을 거친 뒤에도 다음 집합을 적을 수 있다.

$$
\varnothing^{(\omega)}=\lbrace (n,x):x\in\varnothing^{(n)}\rbrace
$$

이 집합이 계산되면 $\varnothing^{(n+1)}$ 도 계산되므로 어느 $\varnothing^{(n)}$ 으로도 계산되지 않고, 따라서 산술적이지 않다. 도약을 서수 $\alpha$ 마다 이어 가면 극한 서수에서 막힌다. $\varnothing^{(\omega\cdot 2)}$ 를 만들려면 $\varnothing^{(\omega)},\varnothing^{(\omega+1)},\dots$ 을 전부 모아야 하는데, 서수 $\omega\cdot 2$ 자체는 무한집합이라 기계에 건넬 수 없다. 대신 $\omega\cdot 2$ 로 올라가는 증가열을 내놓는 프로그램의 번호를 건네면 기계가 아래 단계들을 차례로 불러 합치고, 도약은 이렇게 번호로 지정되는 서수까지 이어진다.

# 정의

## Kleene 의 표기 체계

**Kleene 의 $\mathcal O$ (Kleene's O)** 는 자연수의 집합이고, 각 원소 $a$ 에 서수 $\vert a\vert$ 를 함께 매긴다. 다음 세 조항의 귀납으로 정한다.

- $1\in\mathcal O$ 이고 $\vert 1\vert=0$ 이다.
- $a\in\mathcal O$ 이면 $2^a\in\mathcal O$ 이고 $\vert 2^a\vert=\vert a\vert+1$ 이다.
- $e$ 번째 부분 계산가능 함수 $\varphi_e$ 가 전역함수이고 모든 $n$ 에 대해 $\varphi_e(n)\in\mathcal O$ 이며 $\varphi_e(n)\lt_{\mathcal O}\varphi_e(n+1)$ 이면, $3\cdot 5^e\in\mathcal O$ 이고 $\vert 3\cdot 5^e\vert=\sup_n\vert\varphi_e(n)\vert$ 이다.

여기서 $\lt_{\mathcal O}$ 는 같은 귀납으로 정하는 표기 사이의 순서다. $a$ 는 $2^a$ 의 앞에 있고, $\varphi_e(n)$ 들은 $3\cdot 5^e$ 의 앞에 있으며, 앞에 있는 것의 앞에 있는 표기도 앞에 있다. 그래서 $b\lt_{\mathcal O}a$ 이면 $\vert b\vert\lt\vert a\vert$ 이고, 셋째 조항은 증가열이 한 줄기의 표기들로 이어지기를 요구한다.

$\mathcal O$ 의 원소가 표기하는 서수 전체는 $\omega_1^{\mathrm{CK}}$ 미만의 서수 전체와 같다. 이 $\omega_1^{\mathrm{CK}}$ 를 **Church–Kleene 서수(Church–Kleene ordinal)** 라 하고, 자연수 위의 계산가능한 정렬순서의 순서형이 되지 못하는 최소 서수이기도 하다.

$0,1,2,3$ 의 표기는 $1$, $2^1=2$, $2^2=4$, $2^4=16$ 이다. $\varphi\_e(n)$ 이 $n$ 의 이 표기 $1,2,4,16,\dots$ 를 차례로 내는 프로그램이면 $3\cdot 5^e$ 가 $\omega$ 의 표기다. 한 서수에 표기가 여럿 붙는다.

$\omega$ 로 올라가는 증가열은 여럿이고 그 프로그램 번호가 모두 다른 표기를 준다. 짝수 번째 표기만 내는 프로그램의 번호 $e'$ 에서 나온 $3\cdot 5^{e'}$ 도 $\omega$ 의 표기다.

## 초한 도약

$a\in\mathcal O$ 마다 집합 $H_a$ 를 표기의 귀납을 따라 정한다.

$$
H_1=\varnothing,\qquad H_{2^a}=(H_a)',\qquad H_{3\cdot 5^e}=\lbrace (n,x):x\in H_{\varphi_e(n)}\rbrace
$$

여기서 $(H_a)'$ 은 $H_a$ 를 신탁으로 한 정지 문제다. 위의 표기에서 $H\_2=\varnothing'$, $H\_4=\varnothing''$, $H\_{16}=\varnothing'''$ 이고, $\omega$ 의 표기 $3\cdot 5^e$ 에서 $H\_{3\cdot 5^e}$ 는 직관 절의 $\varnothing^{(\omega)}$ 와 같은 꼴이다.

자연수 집합 $A$ 가 **초산술적(hyperarithmetical)** 이라는 것은 어떤 $a\in\mathcal O$ 에 대해 $A\le_T H_a$ 인 것이다. 초산술적 집합 전체를 $\mathrm{HYP}$ 라 쓴다. $A\le_T H_a$ 인 $a$ 가운데 $\vert a\vert$ 가 가장 작은 것의 서수가 그 집합이 놓이는 층이다.

# 성질

## 표기 선택의 무관성

$a,b\in\mathcal O$ 이고 $\vert a\vert=\vert b\vert$ 이면 $H_a\equiv_T H_b$ 다. 이것이 Spector 유일성 정리(Spector's uniqueness theorem)다.[^1] 증명은 $\vert a\vert$ 에 대한 초한 귀납이고, 두 표기가 같은 서수를 가리키면 그 아래 단계들 사이의 환원을 따라 올라가며 양방향 환원을 잇는다.

따라서 서수 $\alpha\lt \omega_1^{\mathrm{CK}}$ 마다 Turing 차수 $\boldsymbol{0}^{(\alpha)}$ 가 표기 선택과 무관하게 정해지고, 초산술적 집합의 모임도 표기 체계의 세부에 의존하지 않는다.

## Kleene 정리

$\mathrm{HYP}$ 는 [해석적 계층](analytical-hierarchy.md)의 $\Delta^1_1$ 과 같다.[^1]

$\mathrm{HYP}\subseteq\Delta^1_1$ 쪽은 $H_a$ 의 구성을 논리식으로 옮겨 얻는다. " $H$ 가 $a$ 까지의 도약 열이다" 라는 조건은 산술 논리식이므로, $x\in A$ 를 "그런 열이 있고 거기서 $x$ 가 나온다" 로도 "그런 열마다 거기서 $x$ 가 나온다" 로도 쓸 수 있다. 앞의 것이 $\Sigma^1_1$, 뒤의 것이 $\Pi^1_1$ 이다.

$\Delta^1_1\subseteq\mathrm{HYP}$ 쪽은 [Σ¹₁ 경계 정리](sigma11-boundedness.md)를 쓴다. $A$ 와 여집합이 모두 $\Sigma^1_1$ 이면 각각 계산가능한 나무의 족으로 정규형을 갖고, $x\notin A$ 를 증언하는 나무들은 전부 정렬근거이므로 그 순위의 집합이 $\Sigma^1_1$ 로 정의된다. 경계 정리가 이 순위들을 $\omega_1^{\mathrm{CK}}$ 미만의 한 서수로 묶어 주고, 그 서수의 표기 $a$ 에서 $A\le_T H_a$ 가 된다.

## Kleene O 의 복잡도

$\mathcal O$ 는 $\Pi^1_1$ 완전이다.[^1] 셋째 조항이 $\varphi_e$ 의 값 전체가 이미 $\mathcal O$ 에 있기를 요구하므로 정의가 정렬근거성에 걸리고, 그 조건이 $\Pi^1_1$ 이다.

그러므로 $\mathcal O$ 자체는 초산술적이지 않다. 초산술적 집합 하나하나는 $\mathcal O$ 의 원소 하나로 지정되지만, 지정하는 쪽의 목록은 지정되는 쪽의 모임에 들어가지 않는다.

# 활용

- 역수학의 ATR₀. [역수학](reverse-mathematics.md)의 다섯 체계 가운데 $\mathrm{ATR}\_0$ 가 정렬순서를 따라 산술적 내포를 되풀이하는 공리를 쓴다. $\mathrm{ACA}\_0$ 의 최소 $\omega$ 모형은 산술적 집합의 모임이지만, $\mathrm{ATR}\_0$ 에는 최소 $\omega$ 모형이 없다. $\mathrm{HYP}$ 는 $\mathrm{ATR}\_0$ 의 모든 $\omega$ 모형의 교집합이고, 그 자신은 $\mathrm{ATR}\_0$ 의 모형이 아니다.[^1]
- 효과적 [Borel 계층](borel-hierarchy.md)(effective Borel hierarchy). Baire 공간의 Borel 집합에 계산가능한 코드를 붙이면 코드의 순위가 초산술적 계층의 층과 맞는다. 해석적 계층의 활용 절이 드는 Suslin 정리가 이 대응의 상대화된 판본이다.
- 초산술 환원가능성(hyperarithmetical reducibility). $A$ 가 $B$ 에 상대화한 초산술적 집합일 때 $A\le_h B$ 로 쓴다. $\Pi^1_1$ 집합의 구조를 이 환원으로 재고, $\mathcal O$ 가 그 안에서 완전 원소의 자리에 놓인다.

[^1]: G. E. Sacks, *Higher Recursion Theory* (1990), II 장. Spector 유일성 정리는 II.4, Kleene 정리와 Σ¹₁ 경계 정리는 II.2 와 II.5, O 의 Π¹₁ 완전성은 II.7. 역수학 쪽 대응은 S. G. Simpson, *Subsystems of Second Order Arithmetic*, 2판 (2009), VIII.3.

# 연관 문서

## 선수지식

- [서수](ordinals.md)
- [해석적 계층](analytical-hierarchy.md)

## 더 알아보기

- [Σ¹₁ 경계 정리](sigma11-boundedness.md)

#computation #logic #set_theory
