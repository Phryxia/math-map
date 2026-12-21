# 반단순환

# 개요

**반단순환(semisimple ring)** 은 그 위의 모든 가군이 더 쪼갤 수 없는 가군들의 직합으로 갈라지는 환이다. 세 수를 원 위에서 한 칸씩 돌리는 조작은 세 값의 평균 방향과 합이 $0$ 인 방향을 각각 보존하고, 이 두 부분이 공간 전체를 나눈다. 같은 조작을 계수가 $\mathbb F_3$ 인 수에 하면 이렇게 나누어지지 않는다.

Wedderburn–Artin 정리에 따르면 반단순환은 나눗셈환 위의 행렬환 몇 개의 곱이다. 그래서 반단순환 위의 가군은 각 행렬환의 열벡터 공간이 몇 번 들어 있는지로 분류된다.

# 직관

$\mathbb Q^3$ 의 벡터 $(x_0,x_1,x_2)$ 를 한 칸 돌리는 조작을 $g$ 라 하자. $g$ 와 그 거듭제곱의 일차결합이 이루는 환은 $R=\mathbb Q\lbrack x\rbrack/(x^3-1)$ 이고, $x$ 가 $g$ 로 작용한다. 성분이 모두 같은 벡터의 직선 $W$ 는 $g$ 로 보존된다. $W$ 와 겹치지 않고 함께 $\mathbb Q^3$ 을 채우며 $g$ 로 보존되는 부분공간이 있는지 묻는다.

세 값의 평균을 각 성분에 놓는 조작 $e=(1+x+x^2)/3$ 은 $e^2=e$ 를 만족하고, $e$ 의 상이 $W$ 다. $1-e$ 의 상은 성분의 합이 $0$ 인 평면이고, $x$ 와 교환하므로 $g$ 로 보존된다. 두 부분공간이 $\mathbb Q^3$ 을 나눈다. 환도 다음처럼 함께 나뉜다.

$$
R=Re\times R(1-e)\cong\mathbb Q\times\mathbb Q\lbrack x\rbrack/(x^2+x+1)
$$

뒤의 성분은 $1$ 의 원시 세제곱근 $\omega$ 를 더한 체 $\mathbb Q(\omega)$ 다.

계수를 $\mathbb F_3$ 으로 바꾸면 $3=0$ 이라 $e$ 를 만들 수 없다. $\mathbb F_3$ 에서 $x^3-1=(x-1)^3$ 이고, $R$ 의 멱등원은 $0$ 과 $1$ 뿐이라 $(x-1)R$ 을 보충하는 부분가군이 없다. $\mathbb Q$ 위의 $R$ 은 반단순환이고 $\mathbb F_3$ 위의 $R$ 은 아니다.

# 정의

## 단순가군과 반단순가군

환 $R$ 위의 [가군](modules.md) $S$ 가 $0$ 이 아니고 부분가군이 $0$ 과 $S$ 뿐이면 $S$ 를 **단순가군(simple module)** 이라 한다. 단순가군들의 직합과 동형인 가군을 **반단순가군(semisimple module)** 이라 한다.

직관 절의 $\mathbb Q^3$ 에서 직선 $W$ 는 차원이 $1$ 이라 단순가군이다. 합이 $0$ 인 평면도 단순가군이다. 그 안의 $0$ 이 아닌 벡터 $v$ 와 $gv$ 는 일차독립이어서 $g$ 로 보존되는 직선이 없기 때문이다. 따라서 $\mathbb Q^3$ 은 반단순가군이다.

## 반단순환

$R$ 을 왼쪽 곱셈으로 자기 자신 위의 가군으로 본 것이 반단순가군이면 $R$ 을 **반단순환** 이라 한다.

## 나눗셈환

$0$ 이 아닌 모든 원소가 곱셈의 역원을 갖는 환을 **나눗셈환(division ring)** 이라 한다. 가환인 나눗셈환이 체이고, 체 위에서 유한차원인 나눗셈환이 [나눗셈 대수](division-algebras.md)다. 실수 위의 사원수가 가환이 아닌 나눗셈환의 예다.

# 성질

## 보충 부분가군

가군 $M$ 에 대해 다음 두 조건은 서로 동치다.

- $M$ 이 반단순가군이다.
- $M$ 의 모든 부분가군 $N$ 에 $M=N\oplus N'$ 인 부분가군 $N'$ 이 있다.

반단순가군의 부분가군과 몫가군은 다시 반단순가군이다. $R$ 이 반단순환이면 모든 가군이 자유가군 $R^{(I)}$ 의 몫이므로 반단순가군이고, 모든 짧은 완전열이 갈라진다.

## Schur 보조정리

단순가군 $S$ 의 자기준동형환 $\mathop{\mathrm{End}}\nolimits_R(S)$ 는 나눗셈환이다. 이것을 **Schur 보조정리(Schur's lemma)** 라 한다.

$0$ 이 아닌 $f:S\to S$ 의 핵은 $S$ 가 아닌 부분가군이므로 $0$ 이고, 상은 $0$ 이 아닌 부분가군이므로 $S$ 다. $f$ 가 전단사이므로 역사상이 있다.

## Wedderburn–Artin 정리

$R$ 이 반단순환이면 나눗셈환 $D_1,\dots,D_r$ 과 양의 정수 $n_1,\dots,n_r$ 이 있어 다음 동형이 성립한다.

$$
R\cong M_{n_1}(D_1)\times\cdots\times M_{n_r}(D_r)
$$

$r$ 과 짝 $(n_i,D_i)$ 는 순서와 동형을 빼고 하나로 정해진다. 거꾸로 이 꼴의 환은 반단순환이다. 이것을 **Wedderburn–Artin 정리(Wedderburn–Artin theorem)** 라 한다.

증명은 $R$ 을 단순가군의 직합으로 쓰는 데서 시작한다. 동형인 것끼리 모으면 $R\cong S_1^{n_1}\oplus\cdots\oplus S_r^{n_r}$ 이다. 오른쪽 곱셈은 $R$ 의 자기준동형이고, $r\mapsto(1\mapsto r)$ 로 $\mathop{\mathrm{End}}\nolimits_R(R)$ 이 $R$ 의 반대환 $R^{\mathrm{op}}$ 과 같다. 서로 다른 $S_i$ 사이의 준동형은 Schur 보조정리의 논법으로 $0$ 이므로 다음 동형이 나온다.

$$
R^{\mathrm{op}}\cong\mathop{\mathrm{End}}\nolimits_R\Big(\bigoplus S_i^{n_i}\Big)\cong\prod M_{n_i}\big(\mathop{\mathrm{End}}\nolimits_R(S_i)\big)
$$

직합과 곱은 $i=1,\dots,r$ 에 걸친다. $D_i$ 를 $\mathop{\mathrm{End}}\nolimits_R(S_i)$ 의 반대환으로 두면 결론이 나온다.

$M_n(D)$ 에서 열 하나만 남긴 열벡터 공간 $D^n$ 이 단순가군이고, $M_n(D)$ 는 그 $n$ 개의 직합이다. 따라서 $R$ 의 단순가군은 $r$ 개의 열벡터 공간 $D_i^{n_i}$ 이 전부다.

직관 절의 $\mathbb Q\lbrack x\rbrack/(x^3-1)$ 은 $r=2$, $n_1=n_2=1$, $D_1=\mathbb Q$, $D_2=\mathbb Q(\omega)$ 인 경우다.

## 예와 반례

- 체와 나눗셈환은 반단순환이다. $r=1$, $n_1=1$ 인 경우다.
- 정수환 $\mathbb Z$ 는 반단순환이 아니다. 부분가군 $2\mathbb Z$ 를 보충하는 부분가군 $N$ 이 있으면, $N$ 의 $0$ 이 아닌 원소 $m$ 에 대해 $2m$ 이 $2\mathbb Z$ 와 $N$ 에 모두 들어 $2\mathbb Z\cap N\ne 0$ 이다.
- 유한군 $G$ 와 체 $k$ 의 [군환](group-rings.md) $k\lbrack G\rbrack$ 은 $k$ 의 표수가 $\lvert G\rvert$ 를 나누지 않을 때 반단순환이고, 나눌 때는 아니다. 앞쪽이 Maschke 정리(Maschke's theorem)다. 직관 절의 두 경우가 $G=\mathbb Z/3$ 이다.

# 활용

- 유한군의 표현. 복소 군대수 $\mathbb C\lbrack G\rbrack$ 에 정리를 쓰면 $D_i=\mathbb C$ 이고, $n_i$ 가 기약표현의 차원이다. [군의 표현](group-representations.md)에서 $n_1^2+\cdots+n_r^2=\lvert G\rvert$ 가 이 분해의 차원 세기로 나온다.
- 중심단순대수. 체 $K$ 위의 유한차원 중심단순대수(central simple algebra)는 $r=1$ 인 경우라 $M_n(D)$ 꼴이고, [Brauer 군](brauer-groups.md)은 $D$ 로 이 대수들을 분류한다.
- 사원수 대수. 4 차원 중심단순대수는 $n=2$, $D=K$ 이거나 $n=1$ 이므로, [사원수 대수](quaternion-algebras.md)는 $M_2(K)$ 이거나 나눗셈 대수다.
- 대수의 반단순성 판정. [세포대수](cellular-algebras.md)는 세포 가군마다 주어진 쌍선형 형식이 모두 비퇴화인지로 반단순인지 판정하고, 반단순이면 세포 가군이 단순가군의 목록이 된다.

# 연관 문서

## 선수지식

- [가군](modules.md)
- [나눗셈 대수](division-algebras.md)

## 더 알아보기

- [Jacobson 근기](jacobson-radical.md)
- [Jacobson 밀도 정리](jacobson-density-theorem.md)

#ring_theory #algebra #group_theory
