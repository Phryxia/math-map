# Harish-Chandra 동형

# 개요

**Harish-Chandra 동형(Harish-Chandra isomorphism)** 은 [Lie 대수](lie-algebras.md)의 표현을 중심 원소의 값으로 얼마나 구별할 수 있는지 정하는 정리다. $\mathfrak{sl}(2)$ 의 Casimir 원소는 최고무게가 $\lambda$ 인 Verma 가군 위에서 $\lambda(\lambda+2)/2$ 배로 작용하는데, 이 값은 $\lambda$ 와 $-\lambda-2$ 에서 같아 두 가군을 구별하지 못한다. 이 정리는 중심 원소들을 [Weyl 군](weyl-groups.md)에 대해 불변인 다항식으로 옮겨, 값이 같아지는 무게가 정확히 Weyl 군의 이동 작용의 한 궤도임을 보인다.

# 직관

Harish-Chandra 동형은 반단순 Lie 대수의 [보편포락대수](universal-enveloping-algebra.md)에서 모든 원소와 교환하는 원소들이 [Cartan 부분대수](cartan-subalgebras.md) 위의 다항식 가운데 Weyl 군에 대해 불변인 것들과 같다는 정리다.

[최고무게 가군](highest-weight-modules.md)의 $\mathfrak{sl}(2)$ Verma 가군 $M(\lambda)$ 에서 최고무게 벡터 $v$ 는 $Hv=\lambda v$, $Ev=0$ 을 만족한다. 보편포락대수의 Casimir 원소 $C=EF+FE+H^2/2$ 를 작용시키면 $EFv=\lbrack E,F\rbrack v=\lambda v$ 이고 $FEv=0$ 이므로 다음 등식이 나온다.

$$
Cv=\Bigl(\lambda+\frac12\lambda^2\Bigr)v=\frac12\bigl((\lambda+1)^2-1\bigr)v
$$

$C$ 는 모든 원소와 교환하고 $v$ 가 $M(\lambda)$ 를 생성하므로 $C$ 는 $M(\lambda)$ 전체에서 이 상수배다. 이 값은 $\lambda$ 에 대한 다항식이고, $\mu=\lambda+1$ 로 바꾸면 $(\mu^2-1)/2$ 이라 $\mu\mapsto-\mu$ 에 대해 불변이다. $\mu\mapsto-\mu$ 는 $\mathfrak{sl}(2)$ 의 Weyl 군 $\lbrace 1,s\rbrace$ 의 작용이고, $\lambda$ 로는 $\lambda\mapsto-\lambda-2$ 다. 최고무게 가군 문서의 [완전열](exact-sequences.md) $0\to M(-n-2)\to M(n)\to L(n)\to0$ 에서 부분가군과 전체가 $C$ 의 같은 값을 갖는 것이 이 불변성이다.

$\mathfrak{sl}(2)$ 의 보편포락대수에서 모든 원소와 교환하는 원소는 $C$ 의 다항식뿐이다. 그래서 $C$ 의 값과 $\mu^2$ 의 값이 같은 정보이고, 중심은 $\mu$ 의 짝수 다항식들의 환과 같다. 일반 반단순 Lie 대수에서 $\mu\mapsto-\mu$ 대신 Weyl 군 $W$ 를 쓰고 $\lambda+1$ 대신 $\lambda+\rho$ 를 쓴 것이 Harish-Chandra 동형이다.

# 정의

## 중심 지표

$\mathfrak g$ 를 복소 반단순 Lie 대수, $\mathfrak h$ 를 Cartan 부분대수, $\mathfrak g=\mathfrak n^{-}\oplus\mathfrak h\oplus\mathfrak n^{+}$ 을 최고무게 가군의 분해라 한다. $Z(\mathfrak g)$ 는 $U(\mathfrak g)$ 의 중심이다.

$z\in Z(\mathfrak g)$ 는 Verma 가군 $M(\lambda)$ 위에서 상수 $\chi_\lambda(z)$ 배로 작용한다. 대수 준동형 $\chi_\lambda:Z(\mathfrak g)\to\mathbb C$ 를 무게 $\lambda$ 의 **중심 지표(central character)** 라 한다.

$\mathfrak{sl}(2)$ 에서 무게 $\lambda$ 를 수 $\lambda(H)$ 로 적는다. Casimir 원소 $C=EF+FE+H^2/2$ 를 최고무게 벡터 $v$ 에 작용시키면 $Ev=0$, $EFv=Hv=\lambda v$ 이므로 $\chi_\lambda(C)=\lambda+\lambda^2/2$ 이다.

## Harish-Chandra 준동형

Poincaré–Birkhoff–Witt 정리로 다음 직합 분해가 있다.

$$
U(\mathfrak g)=U(\mathfrak h)\oplus\bigl(\mathfrak n^{-}U(\mathfrak g)+U(\mathfrak g)\mathfrak n^{+}\bigr)
$$

첫째 성분에 내리는 사영을 $Z(\mathfrak g)$ 에 제한한 것을 $p$ 라 한다. $U(\mathfrak h)$ 는 $\mathfrak h$ 가 가환이므로 $\mathfrak h^\ast$ 위의 [다항식환](polynomial-rings.md) $S(\mathfrak h)$ 와 같다. $\rho$ 를 양근의 합의 절반이라 하고 $\gamma(z)(\lambda)=p(z)(\lambda-\rho)$ 로 둔 $\gamma:Z(\mathfrak g)\to S(\mathfrak h)$ 를 **Harish-Chandra 준동형(Harish-Chandra homomorphism)** 이라 한다.

$\mathfrak{sl}(2)$ 에서 $EF=FE+H$ 이므로 $C=2FE+H+H^2/2$ 이고, $FE$ 는 $\mathfrak n^{-}U(\mathfrak g)$ 에 속하므로 $p(C)(\lambda)=\lambda+\lambda^2/2$ 이다. $\rho(H)=1$ 이므로 다음 등식이 나온다.

$$
\gamma(C)(\lambda)=(\lambda-1)+\frac12(\lambda-1)^2=\frac12(\lambda^2-1)
$$

# 성질

## 사영과 중심 지표

$z\in Z(\mathfrak g)$ 를 최고무게 벡터에 작용시키면 $\mathfrak n^{+}$ 이 먼저 작용하는 항과 $\mathfrak n^{-}$ 이 마지막에 작용해 무게를 바꾸는 항이 사라지므로 $\chi_\lambda(z)=p(z)(\lambda)$ 다. $\mathfrak{sl}(2)$ 의 계산에서 $\chi_\lambda(C)$ 와 $p(C)(\lambda)$ 가 같은 것이 그 예다.

## Harish-Chandra 정리

Harish-Chandra 정리에 따르면, $\gamma$ 는 $Z(\mathfrak g)$ 에서 $W$ 불변 다항식환 $S(\mathfrak h)^W$ 로 가는 대수 동형사상이다[^1].

증명은 세 부분으로 나뉜다. $W$ 불변성은 단순 반사마다 보인다. $\langle\lambda+\rho,\alpha_i^\vee\rangle$ 가 양의 정수이면 $M(s_i\cdot\lambda)$ 가 $M(\lambda)$ 의 부분가군이라 두 중심 지표가 같고, 이런 $\lambda$ 들이 다항식을 정하기에 충분히 많다.

단사성은 $z$ 를 Poincaré–Birkhoff–Witt 기저로 펼친 최고차항이 $p(z)$ 에 남는다는 데서 나온다. 전사성은 Chevalley 제한 정리(Chevalley restriction theorem) $S(\mathfrak g)^{\mathfrak g}\cong S(\mathfrak h)^W$ 와 등급을 비교해 얻는다.

## 중심 지표가 같을 조건

$\chi_\lambda=\chi_\mu$ 일 필요충분조건은 $\mu=w\cdot\lambda=w(\lambda+\rho)-\rho$ 인 $w\in W$ 가 있다는 것이다.

$W$ 불변 다항식은 $W$ 의 서로 다른 궤도를 구별하므로, 이 조건은 Harish-Chandra 정리에서 따라 나온다.

## 중심의 구조

Chevalley 의 정리로 $S(\mathfrak h)^W$ 는 대수적으로 독립인 동차 다항식 $r=\dim\mathfrak h$ 개로 생성되는 다항식환이다. 따라서 $Z(\mathfrak g)$ 도 $r$ 개의 생성원을 갖는 다항식환이다. 생성원의 차수는 $\mathfrak{sl}(2)$ 에서 $2$ (Casimir 원소), $\mathfrak{sl}(n)$ 에서 $2,3,\dots,n$ 이다.

# 활용

- [범주 O](category-o.md)의 블록 분해에서 가군은 중심 지표로 갈리고, 위 조건으로 한 블록에 드는 단순가군 $L(\mu)$ 의 무게 $\mu$ 는 이동 작용의 한 궤도 $W\cdot\lambda$ 에 들어간다.
- 보편포락대수의 Casimir 원소의 값 $\bigl((\lambda+\rho,\lambda+\rho)-(\rho,\rho)\bigr)/2$ 가 이 동형의 차수 $2$ 성분이다. Killing 형식을 어떻게 규격화하느냐에 따라 상수배만큼 달라진다.
- [Beilinson–Bernstein 국소화](beilinson-bernstein.md)는 중심 지표를 하나 고정한 $U(\mathfrak g)$ 가군들을 [깃발다양체](flag-varieties.md) 위의 [D 가군](d-modules.md)으로 옮긴다.
- 실 반단순 [Lie 군](lie-groups.md)의 무한차원 표현에서 중심 지표는 무한소 지표(infinitesimal character)라 불리고, 기약표현을 분류하는 첫 불변량이다.

[^1]: J. Humphreys, *Introduction to Lie Algebras and Representation Theory* (1972), 23 절(Harish-Chandra 정리와 그 증명). Chevalley 제한 정리와 불변 다항식환의 구조도 같은 절.

# 연관 문서

## 선수지식

- [최고무게 가군](highest-weight-modules.md)

## 더 알아보기

- [범주 O](category-o.md)

#algebra #group_theory
