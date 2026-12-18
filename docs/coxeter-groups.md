# Coxeter 군

# 개요

**Coxeter 군(Coxeter group)** 은 생성원이 모두 위수 2 이고 관계가 두 생성원의 곱의 위수만으로 주어지는 군이다. 거울 두 장을 $60^\circ$ 로 세우고 그 사이에 물체를 놓으면 물체와 그 상을 합쳐 여섯 개가 보이고, 이 상들 사이를 옮기는 변환은 두 거울에 대한 반사를 번갈아 곱해 얻는다. Coxeter 군은 이런 반사군을 거울끼리 이루는 각도만으로 적어, [행렬](matrices.md) $(m_{ij})$ 하나로 군을 정한다.

# 직관

평면에서 원점을 지나는 두 직선을 $60^\circ$ 로 긋고, 각 직선에 대한 반사를 $s$, $t$ 라 하자. 두 반사를 잇달아 한 $st$ 는 $120^\circ$ 회전이므로 세 번 하면 제자리다. 그래서 $s^2=t^2=(st)^3=e$ 가 성립하고, $s$ 와 $t$ 로 만들 수 있는 변환은 $e,s,t,st,ts,sts$ 여섯 개다. 이 여섯은 정삼각형의 대칭이다.

두 직선 사이의 각을 $\pi/m$ 으로 바꾸면 $st$ 는 $2\pi/m$ 회전이어서 $(st)^m=e$ 이고, 변환은 $2m$ 개가 된다. $m=2$ 이면 두 직선이 직교하고 $st=ts$ 다. 두 직선이 평행하면 $st$ 는 평행이동이어서 어떤 거듭제곱도 $e$ 가 아니다. 이를 $m=\infty$ 로 적는다.

반사가 여럿이어도 같은 방식으로, 반사마다 $s_i^2=e$ 이고 두 반사마다 곱의 위수 $m_{ij}$ 만 정해 주면 군이 정해진다. 이렇게 [표시](group-presentations.md)한 군이 Coxeter 군이다. 유클리드 공간에서 유한 개의 반사로 생기는 유한군, 예를 들어 [근계](root-systems.md)의 [Weyl 군](weyl-groups.md)이 이 꼴이다.

# 정의

## Coxeter 계

**Coxeter 행렬(Coxeter matrix)** 은 대각성분이 $1$ 이고 비대각성분이 $\lbrace 2,3,\dots\rbrace\cup\lbrace\infty\rbrace$ 인 대칭행렬 $(m_{ij})$ 다. 이 행렬은 다음 표시로 군 $W$ 를 정한다.

$$
W=\langle s_1,\dots,s_n\mid(s_is_j)^{m_{ij}}=e\rangle
$$

이 군 $W$ 와 생성원 집합 $S=\lbrace s_1,\dots,s_n\rbrace$ 의 쌍 $(W,S)$ 를 **Coxeter 계(Coxeter system)** 라 한다. $m_{ij}=\infty$ 이면 그 쌍에 관계자를 넣지 않는다. 생성원의 개수 $n$ 을 **랭크(rank)** 라 한다.

직관 절의 예는 $m_{12}=3$ 인 랭크 $2$ 의 Coxeter 계이고, $W$ 는 위수 $6$ 인 정삼각형의 대칭군이다.

## Coxeter 도표

꼭짓점이 $S$ 이고, $m_{ij}\ge3$ 인 쌍을 간선으로 이어 $m_{ij}$ 를 그 간선에 적은 그래프가 **Coxeter 도표(Coxeter diagram)** 다. $m_{ij}=3$ 인 간선에는 라벨을 생략한다. $m_{ij}=2$ 인 쌍은 잇지 않는다. 직관 절의 예의 도표는 꼭짓점 둘을 라벨 없는 간선 하나로 이은 것이다.

## 길이 함수

$w\in W$ 를 $S$ 의 원소들의 곱으로 쓸 때 필요한 최소 개수를 $\ell(w)$ 라 하고 **길이 함수(length function)** 라 한다. 그 개수를 실현하는 표현을 **축약 표현(reduced expression)** 이라 한다. 직관 절의 예에서 $\ell(e)=0$, $\ell(s)=\ell(t)=1$, $\ell(st)=\ell(ts)=2$, $\ell(sts)=3$ 이고, $sts$ 와 $tst$ 는 같은 원소의 두 축약 표현이다.

# 성질

## 도표의 성분과 직접곱

도표가 연결되지 않으면 군은 각 성분이 주는 군의 직접곱이다. 서로 다른 성분의 생성원은 $m_{ij}=2$ 여서 교환하기 때문이다. 그러므로 분류는 연결된 도표만 보면 된다.

## 길이의 변화

모든 $w\in W$ 와 $s\in S$ 에 대해 $\ell(ws)=\ell(w)\pm1$ 이다. 부호가 어느 쪽인지로 $w$ 와 $s$ 의 관계가 정해지고, 교환 조건과 Bruhat 순서가 이 부호로 기술된다.

## 기하적 표현

$V$ 를 기저 $\lbrace\alpha_1,\dots,\alpha_n\rbrace$ 의 실벡터공간으로 두고 쌍선형형식을 다음 식으로 정의한다.

$$
B(\alpha_i,\alpha_j)=-\cos\frac{\pi}{m_{ij}}
$$

그러면 $s_i(v)=v-2B(\alpha_i,v)\alpha_i$ 가 $W$ 의 표현을 준다.

Tits 정리에 따르면, 이 표현은 단사이고, $W$ 는 $B$ 를 보존하는 반사로 생성된 군으로 실현된다.

따름으로 생성원 $s_i$ 의 위수가 정확히 2 이고 $s_is_j$ 의 위수가 정확히 $m_{ij}$ 다. 표시만 보아서는 이것이 분명하지 않다. 관계자가 위수의 상한만 주고 하한은 주지 않기 때문이다.

## 유한 Coxeter 군의 분류

$W$ 가 유한일 필요충분조건은 $B$ 가 양의 정부호라는 것이다. 연결된 도표 가운데 그런 것은 네 무한 계열 $A_n,B_n,D_n,I_2(m)$ 과 여섯 예외 $E_6,E_7,E_8,F_4,H_3,H_4$ 다.

$A_n$ 은 [대칭군](symmetric-groups.md) $S_{n+1}$ 이고 $B_n$ 은 부호 있는 순열군, $I_2(m)$ 은 위수 $2m$ 의 이면체군이다. $H_3$ 과 $H_4$ 는 정이십면체와 600 포체의 대칭군이고, 결정학적 조건을 만족하지 않으므로 Weyl 군이 아니다.

증명은 근계의 분류와 같은 계산이다. 양의 정부호 조건을 부분도표에 적용해 금지된 배치를 걸러내고, 가지가 하나인 도표에서 가지 길이의 부등식을 푼다. 근계 쪽과 달리 $m_{ij}=5$ 가 허용되어 $H_3,H_4$ 와 $I_2(5)$ 가 목록에 더 들어간다.

## 교환 조건

강한 교환 조건(strong exchange condition)에 따르면, $w=s_{i_1}\cdots s_{i_k}$ 가 축약 표현이고 반사 $t$ 에 대해 $\ell(tw)\lt \ell(w)$ 이면, 어떤 $j$ 가 있어 $tw=s_{i_1}\cdots\widehat{s_{i_j}}\cdots s_{i_k}$ 다.

이 조건이 Coxeter 군을 반사로 생성된 다른 군들과 구별한다. 위수 2 인 원소들의 집합 $S$ 로 생성된 군 $W$ 에 대해, $(W,S)$ 가 Coxeter 계일 필요충분조건은 교환 조건이 성립한다는 것이다.

따름으로 **삭제 조건**이 나온다. 축약이 아닌 표현에서는 두 개의 생성원을 지워 같은 원소를 얻는다. 축약 표현끼리는 $m_{ij}$ 개의 문자를 번갈아 쓴 낱말을 맞바꾸는 변환만으로 서로 옮겨 간다(Matsumoto 정리).

## Bruhat 순서

$u\le w$ 를 $w$ 의 어떤 축약 표현에서 일부 문자를 지워 $u$ 의 축약 표현을 얻을 수 있는 것으로 정의하면 [부분순서](partial-orders.md)가 되고, 이것이 **Bruhat 순서**다. 삭제 조건이 이 정의가 축약 표현의 선택에 무관함을 보장한다.

Bruhat 순서의 구간이 가진 조합적 성질에서 [Kazhdan–Lusztig 다항식](kazhdan-lusztig.md)이 정의된다. 길이 함수와 Bruhat 순서만 쓰므로 정의 자체는 임의의 Coxeter 군에서 작동한다.

# 활용

- 근계의 Weyl 군은 $m_{ij}\in\lbrace 2,3,4,6\rbrace$ 인 유한 Coxeter 군이다. 이 제한이 근[격자](lattices.md)의 결정학적 조건에서 온다.
- Kazhdan–Lusztig 다항식의 정의가 Coxeter 군의 길이 함수와 Bruhat 순서 위에서 이루어진다. 계수가 음이 아니라는 사실은 Weyl 군 밖에서는 Elias 와 Williamson 이 기하적 해석 없이 증명했다.
- [대수군](algebraic-groups.md)의 Bruhat 분해 $G=\bigsqcup_{w\in W}BwB$ 에서 겹층을 Weyl 군의 원소가 매긴다. 겹층의 차원이 $\ell(w)$ 이고 닫힘 관계가 Bruhat 순서다.
- 아핀 Coxeter 군은 $B$ 가 양의 준정부호이고 퇴화하는 경우에 해당하며, 유클리드 공간의 벽으로 만든 알코브에 작용한다. 유한 Weyl 군과 평행이동 격자의 [반직접곱](semidirect-products.md)이다.
- 쌍곡 Coxeter 군은 $B$ 의 부호수가 $(n-1,1)$ 인 경우이고, 쌍곡공간의 다면체를 거울로 삼은 반사군이 된다.

# 연관 문서

## 선수지식

- [군의 표시](group-presentations.md)
- [근계](root-systems.md)

## 더 알아보기

- [Iwahori–Hecke 대수](iwahori-hecke-algebras.md)
- [삼각군](triangle-groups.md)
- [Weyl 군](weyl-groups.md)
- [Tits 건물](tits-buildings.md)

#group_theory #combinatorics #algebra #linear_algebra
