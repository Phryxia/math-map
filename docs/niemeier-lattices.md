# Niemeier 격자

# 개요

**Niemeier 격자(Niemeier lattice)** 는 모든 벡터의 노름 제곱이 짝수이고 쌍대 격자가 자신과 같은 24 차원 [격자](lattices.md)다. 24 차원 공간에 같은 크기의 공을 겹치지 않게 가장 빽빽하게 채우는 문제에서, 공의 중심을 격자점에 두면 격자의 가장 짧은 벡터의 길이가 공의 지름이 된다. Niemeier 격자는 정확히 24 개이고 짧은 벡터들이 이루는 근계로 분류되므로, 근이 없는 하나인 [Leech 격자](leech-lattice.md)가 이 문제의 답으로 지목된다.

# 직관

짝수 유니모듈러(even unimodular) 격자는 모든 벡터의 노름 제곱이 짝수이고 $L^\ast=L$ 인 격자다. 이런 격자는 차원마다 몇 개뿐이다.

| 차원 n | 8 | 16 | 24 | 32 |
| --- | --- | --- | --- | --- |
| 격자 개수 | 1 | 2 | 24 | 8×10⁷ 이상 |

차원이 8 의 배수가 아니면 하나도 없다. [theta 급수](theta-series.md)가 무게 $n/2$ 의 레벨 1 [모듈러 형식](modular-forms.md)이어야 하는데 그런 형식은 무게가 4 의 배수일 때만 있다. 8 과 16 에서는 목록이 짧고 32 부터는 열거가 불가능하다.

Niemeier 는 1973 년에 24 차원 짝수 유니모듈러 격자가 정확히 24 개임을 보였다. 각 격자의 노름 제곱 2 인 벡터, 곧 근(root)들이 ADE [근계](root-systems.md)를 이루고 그 근계가 격자를 결정한다. 근이 하나도 없는 예외 하나가 Leech 격자이고 나머지 23 개가 근계로 색인된다.

짝수 유니모듈러 격자의 theta 급수는 무게 $n/2$ 의 레벨 1 모듈러 형식이므로, 격자를 세는 문제가 그 무게의 모듈러 형식 공간을 보는 문제가 된다. $n=8$ 이면 무게 4 의 공간이 1 차원이고 격자도 [E₈ 격자](e8-lattice.md) 하나뿐이다. $n=16$ 이면 무게 8 의 공간도 1 차원이라 $E_8\oplus E_8$ 과 $D_{16}^+$ 의 theta 급수가 같아진다.

$n=24$ 에서 무게 12 의 공간이 $E_4^3$ 와 $\Delta$ 가 생성하는 2 차원이 되어 theta 급수가 격자마다 달라질 여지가 생긴다.

$$
\theta_L(\tau)=E_4(\tau)^3+(\vert\Phi\vert-720)\thinspace\Delta(\tau)
$$

$q$ 계수가 노름 제곱 2 인 벡터의 개수 $\vert\Phi\vert$ 이므로 그 정수 하나가 theta 급수를 정한다. Leech 격자는 $\vert\Phi\vert=0$ 이라 $\theta_L=E_4^3-720\Delta$ 이고 $q$ 계수가 0 인 것이 최소 노름 4 를 뜻한다. $n=32$ 에서는 모듈러 형식 공간이 커지며 자유도가 늘고, [질량 공식](mass-formula.md)에서 격자가 $8\times 10^7$ 개 이상이라는 것이 나온다.

# 정의

## 유니모듈러 격자

$L\subset\mathbb R^n$ 을 랭크 $n$ 의 격자라 하자. $L$ 의 모든 벡터와의 내적이 정수인 $x\in\mathbb R^n$ 전체를 쌍대격자 $L^\ast$ 라 한다.

- $L=L^\ast$ 이면 $L$ 을 **유니모듈러(unimodular)** 라 한다. 동치로 Gram [행렬](matrices.md)의 [행렬식](determinants.md)이 $\pm1$ 이다.
- 모든 $x\in L$ 에 대해 $(x,x)\in2\mathbb Z$ 이면 $L$ 을 **짝수(even)** 라 한다.

$E_8$ 격자는 $8$ 차원 짝수 유니모듈러 격자이고, $\mathbb Z^8$ 은 유니모듈러이지만 $(1,0,\dots,0)$ 의 노름 제곱이 $1$ 이라 짝수가 아니다.

## Niemeier 격자

$n=24$ 인 양의정부호 짝수 유니모듈러 격자를 **Niemeier 격자** 라 한다. 그 근 전체

$$
\Phi(L)=\lbrace x\in L:(x,x)=2\rbrace
$$

를 $L$ 의 근계(root system)라 한다. $E_8\oplus E_8\oplus E_8$ 은 Niemeier 격자이고, 근계가 $E_8^3$ 이며 근이 $3\cdot 240=720$ 개다.

## 근격자와 glue 부호

$L$ 을 Niemeier 격자, $Q$ 를 $\Phi(L)$ 이 생성하는 근격자라 하자. $Q$ 는 보통 $L$ 보다 작고 둘 사이가 유한 몫이다.

$$
Q\subseteq L\subseteq Q^\ast
$$

$$
L/Q\ \subset\ Q^\ast/Q
$$

몫 $L/Q$ 를 **glue 부호(glue code)** 라 한다. $E_8^3$ 에서는 $Q=L$ 이어서 glue 부호가 자명하다.

$A_1^{24}$ 에서는 $Q^\ast/Q=(\mathbb Z/2)^{24}$ 이고 glue 부호가 길이 24 의 이진 자기쌍대 부호, 곧 확장 [Golay 부호](golay-codes.md)이며 그 자기동형군이 [Mathieu 군](mathieu-groups.md) $M_{24}$ 다.

## 질량

격자를 개수 대신 자기동형군의 크기의 역수로 가중해 센 것을 **질량(mass)** 이라 한다.

$$
\mathrm{mass}(n)=\sum_{[L]}\frac1{\vert\mathrm{Aut}L\vert}
$$

합은 $n$ 차원 짝수 유니모듈러 격자의 동형류 전체에 걸친다. Minkowski–Siegel 질량 공식이 이 값을 [Bernoulli 수](bernoulli-numbers.md)로 준다.

$$
\mathrm{mass}(n)=\frac{\vert B_{n/2}\vert}{n}\prod_{j=1}^{n/2-1}\frac{\vert B_{2j}\vert}{4j}
$$

우변은 격자를 하나도 모른 채 계산되므로 좌변을 분류 목록으로 계산해 맞추면 목록의 완전성이 확인된다.

# 성질

## Niemeier 분류 정리

Niemeier 격자는 동형을 빼고 정확히 24 개다. 그 가운데 23 개는 랭크 24 의 ADE 근계 $\Phi(L)$ 로 서로 구별되고, 나머지 하나는 $\Phi(L)=\varnothing$ 인 Leech 격자다. 근의 길이가 모두 같으므로 근계는 단순끈 형 $A,D,E$ 의 합이다.

$L$ 이 유니모듈러이므로 $\vert L/Q\vert^2=\vert Q^\ast/Q\vert$ 이고, glue 부호는 $Q^\ast/Q$ 위의 판별식 형식에 대해 자기쌍대인 부분군이다. 각 근계마다 그런 부호가 하나씩이므로 근계가 격자의 이름이 된다.

## 차원별 질량

$n=8$ 에서 질량이 $1/\vert W(E_8)\vert$ 이다. 격자가 하나뿐이고 자기동형군이 $E_8$ 의 [Weyl 군](weyl-groups.md)이라는 것이 Bernoulli 수의 곱에서 재현된다. $n=16$ 도 두 격자의 자기동형군 위수만으로 좌변이 만들어진다.

$n=24$ 의 질량 $7.9\times10^{-15}$ 이 극히 작은 것은 자기동형군들이 거대하기 때문이고, 24 개를 다 더해 이 값이 나온다는 것이 목록의 완전성 검산이었다.

$n=32$ 에서는 질량이 4 천만을 넘는다. 자기동형군이 $\pm1$ 을 포함해 위수가 최소 2 이므로 항 하나가 $1/2$ 이하이고, 격자가 적어도 $8\times10^7$ 개 있어야 한다. 분류는 포기되었다.

## Coxeter 수의 일치

Niemeier 근계에서는 기약 성분들의 Coxeter 수가 전부 같다. $A_5^4D_4$ 에서 $A_5$ 와 $D_4$ 의 Coxeter 수가 둘 다 6 이다.

기약 근계에서 근의 개수는 랭크와 Coxeter 수의 곱이다. 성분 $i$ 의 랭크를 $r_i$, Coxeter 수를 $h_i$ 라 하면 랭크 합이 24 인 성분들의 근 개수 총합은 다음이다.

$$
\vert\Phi\vert=\sum_i r_ih_i
$$

Venkov 의 논증은 theta 급수 항등식을 각 성분에 적용해 모든 성분에서 근 개수가 랭크의 $h$ 배가 되게 하고, 그래서 $\vert\Phi\vert=24h$ 가 된다. 곧 모든 $h_i$ 가 같다.

이 제약으로 후보 근계가 23 개로 줄고 그 열거는 초등적이다. 분류의 어려운 절반은 각 후보가 실제로 격자를 하나씩 주고 그것이 전부임을 보이는 쪽이다.

## 24 개의 구조

| 근계 | h | 비고 |
|---|---|---|
| (없음) | — | Leech 격자, 최소 노름 4 |
| $A_1^{24}$ | 2 | glue 가 확장 Golay 부호, $\mathrm{Aut}$ 에 $M_{24}$ |
| $A_2^{12}$ | 3 | glue 가 삼진 Golay 부호 |
| $E_8^3$ | 30 | $E_8\oplus E_8\oplus E_8$ |
| $D_{16}E_8$ | 30 | $D_{16}^+\oplus E_8$ |
| $D_{24}$ | 46 | 성분 하나뿐인 $D_{24}^+$ |
| $A_{24}$ | 25 | |

나머지 17 개도 근계 하나가 이름이다. 성분이 잘게 쪼개질수록 glue 부호가 커지고 자기동형군의 순열 부분이 풍부해지며, $A_1^{24}$ 가 그 극단으로 Golay 부호와 $M_{24}$ 를 준다.

$h=30$ 에서 $E_8^3$ 와 $D_{16}E_8$ 이 함께 나오듯 $h=30,18,12,10,6$ 에서는 $h$ 가 같은 근계가 둘씩 있다. 격자를 결정하는 것은 근계 전체이지 $h$ 하나가 아니다.

## Leech 격자의 예외성

Leech 격자는 목록에서 근이 없는 유일한 원소다.

- 최소 노름이 4 이고 24 차원 격자 채움의 밀도가 최대다.
- 근이 없으므로 Weyl 군이 자명하고 자기동형군 전체가 순열 부분이다. 그것이 Conway 군 $\mathrm{Co_0}$ 이고 위수가 $8315553613086720000$ 이다. 중심 $\lbrace\pm1\rbrace$ 로 나눈 $\mathrm{Co_1}$ 이 산재 단순군이며 벡터의 안정자에서 $\mathrm{Co_2}$, $\mathrm{Co_3}$ 와 여러 산재군이 나온다.
- 근이 있는 격자로 만든 [정점작용소대수](vertex-operator-algebras.md)는 무게 1 부분공간에 [Lie 대수](lie-algebras.md)가 있다. $V^\natural$ 은 그 부분이 비어야 괴물군이 작용하므로, 그 구성은 근이 없는 Leech 격자에서 출발한다.

목록이 24 개뿐이므로 근이 없다는 조건이 사실상 유일성 조건이다.

## 홀 격자와 부정부호

짝수 조건을 빼면 목록이 달라진다. 홀 유니모듈러 격자는 $\mathbb Z^n$ 이 항상 있어 모든 차원에 존재하고 24 차원에는 156 개가 있다. 그중 $\mathbb Z^{24}$ 를 뺀 것들도 근계로 색인되며 짝수 경우와 평행한 구조를 갖는다.

부정부호 짝수 유니모듈러 격자는 $p,q\gt 0$ 이고 $p\equiv q\bmod 8$ 인 각 부호수 $(p,q)$ 마다 정확히 하나다. 특히 $\mathrm{II_{25,1}}$ 의 Weyl 군의 기본영역 벽이 Leech 격자의 점들로 색인된다(Conway 의 정리). 24 차원의 유한한 복잡성이 25+1 차원의 무한 대칭으로 펼쳐지며, Borcherds 가 괴물 Lie 대수를 만들 때 쓴 기하가 이것이다.

# 활용

## 부호와 격자의 사전

Construction A 는 이진 부호 $C\subseteq\mathbb F_2^n$ 에서 격자를 만든다.

$$
L_C=\lbrace x\in\mathbb Z^n:x\bmod2\in C\rbrace/\sqrt2
$$

$C$ 가 자기쌍대이면 $L_C$ 가 유니모듈러이고 모든 부호어 무게가 4 의 배수이면 짝수다. [확장 Hamming 부호](hamming-codes.md)가 $E_8$ 을, 확장 Golay 부호가 Leech 격자를 준다(후자는 Construction B/C 로 보정을 거친다). [오류정정부호](error-correcting-codes.md)의 분류와 격자 분류가 같은 문제의 두 판본이고, 부호의 무게 열거다항식과 격자의 theta 급수가 서로 번역된다.

## 등스펙트럼 다양체

격자 $L$ 에서 평탄 [원환면](torus.md) $\mathbb R^n/L$ 을 만들면 Laplace 작용소의 스펙트럼이 $L^\ast$ 의 벡터 노름들로 주어지므로 theta 급수가 같으면 스펙트럼이 같다. $n=16$ 의 두 격자는 theta 급수가 같고 격자로는 다르므로 [등스펙트럼](isospectral-manifolds.md)이지만 등거리가 아닌 16 차원 평탄 원환면 쌍을 준다. Milnor 가 1964 년에 발표한 이 예가 북소리로 북 모양을 들을 수 있는가에 대한 최초의 반례다.[^1]

## 끈이론의 두 가지 이론

26 차원 보손 끈에서 16 차원을 짝수 유니모듈러 격자로 말아 넣으면 게이지 대칭이 근계에서 나온다. 16 차원 격자가 둘뿐이므로 이론도 둘뿐이고 그것이 헤테로틱 끈의 $E_8\times E_8$ 과 $\mathrm{Spin}(32)/\mathbb Z_2$ 이며, 두 이론은 서로 쌍대다.

24 차원 쪽에서는 Niemeier 격자들이 $c=24$ 정점작용소대수의 구성 재료가 되며 그 71 개 목록([Schellekens 목록](schellekens-list.md))의 상당 부분을 이 격자들이 준다.

[^1]: J. Milnor, *Eigenvalues of the Laplace operator on certain manifolds*, PNAS 51 (1964). 분류 원논문은 H.-V. Niemeier, *Definite quadratische Formen der Dimension 24 und Diskriminante 1*, J. Number Theory 5 (1973). 근계 조건의 간결한 증명은 B. Venkov 의 논증으로, J. Conway–N. Sloane, *Sphere Packings, Lattices and Groups* (3판, 1999) 18 장에 실려 있다. 질량 공식과 24 개 격자의 자기동형군 위수 표는 같은 책 16 장. II₂₅,₁ 과 Leech 격자의 관계는 같은 책 26–27 장.

# 연관 문서

## 선수지식

- [theta 급수](theta-series.md)
- [구 채우기](sphere-packing.md)
- [질량 공식](mass-formula.md)

## 더 알아보기

- [Umbral moonshine](umbral-moonshine.md)
- [Schellekens 목록](schellekens-list.md)

#number_theory #linear_algebra #combinatorics
